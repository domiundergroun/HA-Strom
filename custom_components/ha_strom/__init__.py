"""HA-Strom – Stromverbrauchs-Übersicht für Home Assistant."""

from __future__ import annotations

import copy
import logging
import uuid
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

from .const import (
    BACKUP_STORAGE_KEY,
    CARD_FILENAME,
    DEFAULT_SETTINGS,
    DOMAIN,
    EVENT_SETTINGS_UPDATED,
    MAX_AUTO_BACKUPS,
    MAX_BACKUPS,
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

SETTINGS_SCHEMA = vol.Schema(
    {
        vol.Optional("title", default="Stromverbrauch"): cv.string,
        vol.Optional("total_source", default="meter"): vol.In(["meter", "devices", "energy"]),
        vol.Optional("main_sensors", default=[]): [MAIN_SENSOR_SCHEMA],
        vol.Optional("main_power_sensor", default=""): cv.string,
        vol.Optional("price_ct", default=35.0): vol.All(vol.Coerce(float), vol.Range(min=0, max=1000)),
        vol.Optional("base_fee_month", default=0.0): vol.All(vol.Coerce(float), vol.Range(min=0, max=10000)),
        vol.Optional("filter_enabled", default=True): cv.boolean,
        vol.Optional("max_device_kw", default=3.7): vol.All(vol.Coerce(float), vol.Range(min=0.01, max=1000)),
        vol.Optional("max_main_kw", default=15.0): vol.All(vol.Coerce(float), vol.Range(min=0.01, max=10000)),
        vol.Optional("devices", default=[]): [DEVICE_SCHEMA],
    },
    extra=vol.REMOVE_EXTRA,
)


class StromData:
    """Hält Einstellungen und Backups und speichert sie dauerhaft."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self._backup_store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, BACKUP_STORAGE_KEY)
        self.settings: dict[str, Any] = SETTINGS_SCHEMA(copy.deepcopy(DEFAULT_SETTINGS))
        self.backups: list[dict[str, Any]] = []

    async def async_load(self) -> None:
        stored = await self._store.async_load()
        if stored:
            try:
                self.settings = SETTINGS_SCHEMA(stored)
            except vol.Invalid as err:
                _LOGGER.warning("Gespeicherte Einstellungen ungültig, nutze Standard: %s", err)
        backups = await self._backup_store.async_load()
        if backups and isinstance(backups.get("backups"), list):
            self.backups = backups["backups"]

    async def async_save(self, settings: dict[str, Any]) -> dict[str, Any]:
        new = SETTINGS_SCHEMA(settings)
        old = self.settings
        if new != old and (old.get("main_sensors") or old.get("devices")):
            # automatische Sicherung des bisherigen Stands
            self._add_backup(old, "Automatisch vor Änderung", auto=True)
            await self._save_backups()
        self.settings = new
        await self._store.async_save(self.settings)
        self.hass.bus.async_fire(EVENT_SETTINGS_UPDATED, {})
        return self.settings

    def _add_backup(self, settings: dict[str, Any], name: str, auto: bool) -> dict[str, Any]:
        entry = {
            "id": uuid.uuid4().hex,
            "created": dt_util.utcnow().isoformat(),
            "name": name,
            "auto": auto,
            "version": VERSION,
            "settings": copy.deepcopy(settings),
        }
        self.backups.insert(0, entry)
        autos = [b for b in self.backups if b.get("auto")]
        for extra in autos[MAX_AUTO_BACKUPS:]:
            self.backups.remove(extra)
        del self.backups[MAX_BACKUPS:]
        return entry

    async def async_create_backup(self, name: str, settings: dict[str, Any] | None) -> dict[str, Any]:
        data = SETTINGS_SCHEMA(settings) if settings is not None else self.settings
        entry = self._add_backup(data, name or "Manuelle Sicherung", auto=False)
        await self._save_backups()
        return entry

    async def async_delete_backup(self, backup_id: str) -> None:
        self.backups = [b for b in self.backups if b.get("id") != backup_id]
        await self._save_backups()

    async def _save_backups(self) -> None:
        await self._backup_store.async_save({"backups": self.backups})


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Websocket-Befehle registrieren (einmalig)."""
    for cmd in (ws_get_settings, ws_save_settings, ws_backup_list, ws_backup_create, ws_backup_delete):
        websocket_api.async_register_command(hass, cmd)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Integration einrichten."""
    data = StromData(hass)
    await data.async_load()
    hass.data[DOMAIN] = data

    # Statische Pfade lassen sich nicht wieder abmelden → nur einmal registrieren.
    if not hass.data.get(f"{DOMAIN}_static"):
        await hass.http.async_register_static_paths(
            [StaticPathConfig(URL_BASE, str(Path(__file__).parent / "frontend"), cache_headers=False)]
        )
        hass.data[f"{DOMAIN}_static"] = True

    frontend.add_extra_js_url(hass, CARD_URL)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Integration entladen."""
    frontend.remove_extra_js_url(hass, CARD_URL)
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


@websocket_api.websocket_command({vol.Required("type"): "ha_strom/backup/list"})
@websocket_api.require_admin
@callback
def ws_backup_list(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> None:
    """Alle Sicherungen liefern."""
    if (data := _get_data(hass, connection, msg)) is None:
        return
    connection.send_result(msg["id"], {"backups": data.backups})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "ha_strom/backup/create",
        vol.Optional("name", default=""): str,
        vol.Optional("settings"): dict,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_backup_create(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> None:
    """Sicherung anlegen."""
    if (data := _get_data(hass, connection, msg)) is None:
        return
    try:
        entry = await data.async_create_backup(msg["name"], msg.get("settings"))
    except vol.Invalid as err:
        connection.send_error(msg["id"], "invalid_format", str(err))
        return
    connection.send_result(msg["id"], {"backup": entry})


@websocket_api.websocket_command(
    {vol.Required("type"): "ha_strom/backup/delete", vol.Required("backup_id"): str}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_backup_delete(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> None:
    """Sicherung löschen."""
    if (data := _get_data(hass, connection, msg)) is None:
        return
    await data.async_delete_backup(msg["backup_id"])
    connection.send_result(msg["id"], {"ok": True})
