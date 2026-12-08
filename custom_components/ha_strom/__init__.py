"""HA-Strom – Stromverbrauchs-Übersicht für Home Assistant."""

from __future__ import annotations

import copy
import io
import uuid
import json
import logging
import zipfile
from pathlib import Path
from typing import Any

import voluptuous as vol

from homeassistant.components import frontend, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.storage import Store
from homeassistant.helpers.typing import ConfigType
from homeassistant.util import dt as dt_util

from .http_api import HaStromBackupView

from .backup import DEFAULT_BACKUP, BackupError, BackupManager, clean_backup_config, public_backup, test_connection
from .const import (
    BACKUP_STORAGE_KEY,
    METER_STORAGE_KEY,
    CARD_FILENAME,
    DEFAULT_SETTINGS,
    DOMAIN,
    EVENT_SETTINGS_UPDATED,
    STORAGE_KEY,
    STORAGE_VERSION,
    URL_BASE,
    VERSION,
)

_LOGGER = logging.getLogger(__name__)

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

CARD_URL = f"{URL_BASE}/{CARD_FILENAME}?v={VERSION}"

DEVICE_SCHEMA = vol.Schema(
    {
        vol.Required("name"): cv.string,
        vol.Required("entity_id"): cv.string,
        vol.Optional("icon", default="mdi:power-plug"): cv.string,
        vol.Optional("color", default="#7c5cff"): cv.string,
        vol.Optional("invert", default=False): cv.boolean,
        vol.Optional("max_kw", default=0.0): vol.All(vol.Coerce(float), vol.Range(min=0, max=1000)),
        vol.Optional("power_entity", default=""): cv.string,
        vol.Optional("id", default=""): cv.string,
        vol.Optional("sensor_log", default=[]): [
            vol.Schema(
                {
                    vol.Required("entity_id"): cv.string,
                    vol.Optional("since", default=""): cv.string,
                    vol.Optional("until", default=""): cv.string,
                },
                extra=vol.REMOVE_EXTRA,
            )
        ],
        vol.Optional("extra_sensors", default=[]): [
            vol.Schema(
                {vol.Required("entity_id"): cv.string, vol.Optional("power_entity", default=""): cv.string},
                extra=vol.REMOVE_EXTRA,
            )
        ],
    },
    extra=vol.REMOVE_EXTRA,
)

MAIN_SENSOR_SCHEMA = vol.Schema(
    {
        vol.Required("entity_id"): cv.string,
        vol.Optional("label", default=""): cv.string,
    },
    extra=vol.REMOVE_EXTRA,
)

POWER_SENSOR_SCHEMA = vol.Schema(
    {
        vol.Required("entity_id"): cv.string,
        vol.Optional("label", default=""): cv.string,
        vol.Optional("invert", default=False): cv.boolean,
    },
    extra=vol.REMOVE_EXTRA,
)

SETTINGS_SCHEMA = vol.Schema(
    {
        vol.Optional("title", default="Stromverbrauch"): cv.string,
        vol.Optional("total_source", default="meter"): vol.In(["meter", "devices", "energy"]),
        vol.Optional("main_sensors", default=[]): [MAIN_SENSOR_SCHEMA],
        vol.Optional("main_power_sensor", default=""): cv.string,
        vol.Optional("main_power_sensors", default=[]): [POWER_SENSOR_SCHEMA],
        vol.Optional("price_ct", default=35.0): vol.All(vol.Coerce(float), vol.Range(min=0, max=1000)),
        vol.Optional("base_fee_month", default=0.0): vol.All(vol.Coerce(float), vol.Range(min=0, max=10000)),
        vol.Optional("chart_type", default="bar"): vol.In(["bar", "line", "pie"]),
        vol.Optional("fill_gaps", default=True): cv.boolean,
        vol.Optional("filter_enabled", default=True): cv.boolean,
        vol.Optional("max_device_kw", default=3.7): vol.All(vol.Coerce(float), vol.Range(min=0.01, max=1000)),
        vol.Optional("max_main_kw", default=15.0): vol.All(vol.Coerce(float), vol.Range(min=0.01, max=10000)),
        vol.Optional("devices", default=[]): [DEVICE_SCHEMA],
    },
    extra=vol.REMOVE_EXTRA,
)


class StromData:
    """Hält Einstellungen und Backup-Konfiguration und speichert sie dauerhaft."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self._backup_store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, BACKUP_STORAGE_KEY)
        self.settings: dict[str, Any] = SETTINGS_SCHEMA(copy.deepcopy(DEFAULT_SETTINGS))
        self.backup: dict[str, Any] = copy.deepcopy(DEFAULT_BACKUP)
        self._meter_store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, METER_STORAGE_KEY)
        self.meter: dict[str, Any] = {"readings": [], "monthly": []}

    async def async_load(self) -> None:
        stored = await self._store.async_load()
        if stored:
            try:
                self.settings = SETTINGS_SCHEMA(stored)
            except vol.Invalid as err:
                _LOGGER.warning("Gespeicherte Einstellungen ungültig, nutze Standard: %s", err)
        meter = await self._meter_store.async_load()
        if isinstance(meter, dict):
            self.meter = {
                "readings": [r for r in meter.get("readings", []) if isinstance(r, dict)],
                "monthly": [m for m in meter.get("monthly", []) if isinstance(m, dict)],
            }
        backup = await self._backup_store.async_load()
        if isinstance(backup, dict):
            self.backup = {**copy.deepcopy(DEFAULT_BACKUP), **{k: v for k, v in backup.items() if k in DEFAULT_BACKUP}}

    async def async_save(self, settings: dict[str, Any]) -> dict[str, Any]:
        self.settings = SETTINGS_SCHEMA(settings)
        await self._store.async_save(self.settings)
        self.hass.bus.async_fire(EVENT_SETTINGS_UPDATED, {})
        return self.settings

    # ---------------------------------------------------------- Zählerstände
    async def _save_meter(self) -> None:
        self.meter["readings"].sort(key=lambda r: r["ts"])
        self.meter["monthly"].sort(key=lambda m: m["month"])
        await self._meter_store.async_save(self.meter)

    async def async_add_reading(self, ts: str, value: float, note: str) -> dict[str, Any]:
        parsed = dt_util.parse_datetime(ts)
        if parsed is None:
            raise ValueError("Ungültiges Datum")
        self.meter["readings"].append(
            {
                "id": uuid.uuid4().hex,
                "ts": dt_util.as_utc(parsed).isoformat(),
                "value": float(value),
                "note": note,
                "created": dt_util.utcnow().isoformat(timespec="seconds"),
            }
        )
        await self._save_meter()
        return self.meter

    async def async_delete_reading(self, reading_id: str) -> dict[str, Any]:
        self.meter["readings"] = [r for r in self.meter["readings"] if r.get("id") != reading_id]
        await self._save_meter()
        return self.meter

    async def async_save_monthly(self, entries: list[dict[str, Any]], replace: bool) -> dict[str, Any]:
        current = {} if replace else {m["month"]: m for m in self.meter["monthly"]}
        now = dt_util.utcnow().isoformat(timespec="seconds")
        for entry in entries:
            current[entry["month"]] = {"month": entry["month"], "value": float(entry["value"]), "saved": now}
        self.meter["monthly"] = list(current.values())
        await self._save_meter()
        return self.meter

    # ------------------------------------------------------------- Sicherung
    def backup_payload(self) -> dict[str, Any]:
        return {
            "format": "ha-strom-backup",
            "version": 1,
            "app_version": VERSION,
            "exported": dt_util.utcnow().isoformat(timespec="seconds"),
            "settings": self.settings,
            "meter": self.meter,
        }

    async def async_build_backup(self) -> bytes:
        """Komplette Sicherung als ZIP (Einstellungen, Zähler, Geräte)."""
        payload = copy.deepcopy(self.backup_payload())

        def _build() -> bytes:
            buffer = io.BytesIO()
            with zipfile.ZipFile(buffer, "w", zipfile.ZIP_DEFLATED) as archive:
                archive.writestr("ha-strom.json", json.dumps(payload, ensure_ascii=False, indent=2))
            return buffer.getvalue()

        return await self.hass.async_add_executor_job(_build)

    @staticmethod
    def read_backup_file(path: str) -> dict[str, Any]:
        """Liest eine Sicherung (ZIP oder JSON-Datei). Blockierend."""
        with open(path, "rb") as file:
            head = file.read(2)
        if head == b"PK":
            try:
                with zipfile.ZipFile(path) as archive:
                    if "ha-strom.json" not in archive.namelist():
                        raise ValueError("In der ZIP-Datei fehlt ha-strom.json")
                    data = json.loads(archive.read("ha-strom.json").decode("utf-8"))
            except zipfile.BadZipFile as err:
                raise ValueError("Die ZIP-Datei ist beschädigt") from err
        else:
            try:
                with open(path, encoding="utf-8") as file:
                    data = json.load(file)
            except (UnicodeDecodeError, json.JSONDecodeError) as err:
                raise ValueError("Die Datei ist keine HA-Strom-Sicherung") from err
        if not isinstance(data, dict) or not isinstance(data.get("settings"), dict) or not (
            data.get("format") == "ha-strom-backup" or data.get("app") == "ha-strom"
        ):
            raise ValueError("Die Datei ist keine HA-Strom-Sicherung")
        return data

    async def async_restore_backup(self, path: str) -> dict[str, Any]:
        data = await self.hass.async_add_executor_job(self.read_backup_file, path)
        try:
            settings = await self.async_save(data["settings"])
        except vol.Invalid as err:
            raise ValueError(f"Die Sicherung enthält ungültige Einstellungen: {err}") from err
        meter = data.get("meter")
        if isinstance(meter, dict):
            self.meter = {
                "readings": [r for r in meter.get("readings", []) if isinstance(r, dict) and "ts" in r and "value" in r],
                "monthly": [m for m in meter.get("monthly", []) if isinstance(m, dict) and "month" in m and "value" in m],
            }
            for r in self.meter["readings"]:
                r.setdefault("id", uuid.uuid4().hex)
            await self._save_meter()
        return {
            "settings": settings,
            "main_sensors": len(settings["main_sensors"]),
            "devices": len(settings["devices"]),
            "readings": len(self.meter["readings"]),
        }

    # ------------------------------------------------- Automatisches Backup
    async def async_save_backup_config(self, raw: dict[str, Any]) -> dict[str, Any]:
        self.backup = clean_backup_config(raw, self.backup)
        await self._backup_store.async_save(self.backup)
        return public_backup(self.backup)

    async def async_set_backup_status(self, last: dict[str, Any]) -> None:
        self.backup["last"] = last
        await self._backup_store.async_save(self.backup)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Websocket-Befehle registrieren (einmalig)."""
    for cmd in (
        ws_get_settings, ws_save_settings, ws_backup_get, ws_backup_save, ws_backup_test, ws_backup_run,
        ws_meter_get, ws_meter_add, ws_meter_delete, ws_meter_monthly,
    ):
        websocket_api.async_register_command(hass, cmd)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Integration einrichten."""
    data = StromData(hass)
    await data.async_load()
    hass.data[DOMAIN] = data
    manager = BackupManager(hass, data)
    hass.data[f"{DOMAIN}_backup"] = manager
    manager.async_start()

    # Statische Pfade lassen sich nicht wieder abmelden → nur einmal registrieren.
    if not hass.data.get(f"{DOMAIN}_static"):
        await hass.http.async_register_static_paths(
            [StaticPathConfig(URL_BASE, str(Path(__file__).parent / "frontend"), cache_headers=False)]
        )
        hass.http.register_view(HaStromBackupView())
        hass.data[f"{DOMAIN}_static"] = True

    frontend.add_extra_js_url(hass, CARD_URL)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Integration entladen."""
    frontend.remove_extra_js_url(hass, CARD_URL)
    manager = hass.data.pop(f"{DOMAIN}_backup", None)
    if manager:
        manager.async_stop()
    hass.data.pop(DOMAIN, None)
    return True


def _get_data(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> StromData | None:
    data = hass.data.get(DOMAIN)
    if data is None:
        connection.send_error(msg["id"], "not_loaded", "HA-Strom ist nicht eingerichtet")
    return data


@websocket_api.websocket_command({vol.Required("type"): "ha_strom/settings/get"})
@callback
def ws_get_settings(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> None:
    """Einstellungen an die Karte liefern."""
    if (data := _get_data(hass, connection, msg)) is None:
        return
    connection.send_result(msg["id"], {"settings": data.settings, "version": VERSION})


@websocket_api.websocket_command(
    {vol.Required("type"): "ha_strom/settings/save", vol.Required("settings"): dict}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save_settings(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> None:
    """Einstellungen aus der Karte speichern."""
    if (data := _get_data(hass, connection, msg)) is None:
        return
    try:
        settings = await data.async_save(msg["settings"])
    except vol.Invalid as err:
        connection.send_error(msg["id"], "invalid_format", str(err))
        return
    connection.send_result(msg["id"], {"settings": settings, "version": VERSION})


def _manager(hass: HomeAssistant) -> BackupManager:
    return hass.data[f"{DOMAIN}_backup"]


@websocket_api.websocket_command({vol.Required("type"): "ha_strom/backup/get"})
@websocket_api.require_admin
@callback
def ws_backup_get(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> None:
    """Backup-Einstellungen (ohne Passwort) liefern."""
    if (data := _get_data(hass, connection, msg)) is None:
        return
    connection.send_result(msg["id"], {"backup": public_backup(data.backup)})


@websocket_api.websocket_command(
    {vol.Required("type"): "ha_strom/backup/save", vol.Required("config"): dict}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_backup_save(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> None:
    """Backup-Einstellungen speichern und Zeitplan neu setzen."""
    if (data := _get_data(hass, connection, msg)) is None:
        return
    try:
        public = await data.async_save_backup_config(msg["config"])
    except ValueError as err:
        connection.send_error(msg["id"], "invalid", str(err))
        return
    _manager(hass).async_reschedule()
    connection.send_result(msg["id"], {"backup": public, "message": "Backup-Einstellungen gespeichert"})


@websocket_api.websocket_command(
    {vol.Required("type"): "ha_strom/backup/test", vol.Optional("config"): dict}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_backup_test(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> None:
    """Verbindung zum FTP-Server prüfen."""
    if (data := _get_data(hass, connection, msg)) is None:
        return
    try:
        cfg = clean_backup_config({**msg.get("config", {}), "enabled": False}, data.backup)
        if not cfg["host"] or not cfg["user"]:
            raise ValueError("Bitte Server und Benutzer eintragen")
        message = await hass.async_add_executor_job(test_connection, cfg)
    except (ValueError, BackupError) as err:
        connection.send_error(msg["id"], "backup_failed", str(err))
        return
    connection.send_result(msg["id"], {"backup": public_backup(data.backup), "message": message})


@websocket_api.websocket_command({vol.Required("type"): "ha_strom/backup/run"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_backup_run(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> None:
    """Backup jetzt erstellen und hochladen."""
    if (data := _get_data(hass, connection, msg)) is None:
        return
    try:
        message = await _manager(hass).async_run()
    except BackupError as err:
        connection.send_error(msg["id"], "backup_failed", str(err))
        return
    connection.send_result(msg["id"], {"backup": public_backup(data.backup), "message": message})


# ------------------------------------------------------------------ Zählerstände
@websocket_api.websocket_command({vol.Required("type"): "ha_strom/meter/get"})
@callback
def ws_meter_get(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> None:
    """Gespeicherte Zählerstände liefern."""
    if (data := _get_data(hass, connection, msg)) is None:
        return
    connection.send_result(msg["id"], data.meter)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "ha_strom/meter/add",
        vol.Required("ts"): str,
        vol.Required("value"): vol.All(vol.Coerce(float), vol.Range(min=0, max=100000000)),
        vol.Optional("note", default=""): str,
    }
)
@websocket_api.async_response
async def ws_meter_add(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> None:
    """Zählerstand speichern."""
    if (data := _get_data(hass, connection, msg)) is None:
        return
    try:
        meter = await data.async_add_reading(msg["ts"], msg["value"], msg["note"])
    except ValueError as err:
        connection.send_error(msg["id"], "invalid", str(err))
        return
    connection.send_result(msg["id"], meter)


@websocket_api.websocket_command(
    {vol.Required("type"): "ha_strom/meter/delete", vol.Required("reading_id"): str}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_meter_delete(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> None:
    """Zählerstand löschen."""
    if (data := _get_data(hass, connection, msg)) is None:
        return
    connection.send_result(msg["id"], await data.async_delete_reading(msg["reading_id"]))


@websocket_api.websocket_command(
    {
        vol.Required("type"): "ha_strom/meter/monthly",
        vol.Required("entries"): [
            {vol.Required("month"): vol.Match(r"^\d{4}-\d{2}$"), vol.Required("value"): vol.Coerce(float)}
        ],
        vol.Optional("replace", default=False): bool,
    }
)
@websocket_api.async_response
async def ws_meter_monthly(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> None:
    """Zählerstände zum Monatsersten speichern."""
    if (data := _get_data(hass, connection, msg)) is None:
        return
    connection.send_result(msg["id"], await data.async_save_monthly(msg["entries"], msg["replace"]))

