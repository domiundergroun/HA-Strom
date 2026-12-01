"""HA-Strom – Stromverbrauchs-Übersicht für Home Assistant."""

from __future__ import annotations

import copy
import logging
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

from .const import (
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
        vol.Optional("main_sensors", default=[]): [MAIN_SENSOR_SCHEMA],
        vol.Optional("price_ct", default=35.0): vol.All(
            vol.Coerce(float), vol.Range(min=0, max=1000)
        ),
        vol.Optional("base_fee_month", default=0.0): vol.All(
            vol.Coerce(float), vol.Range(min=0, max=10000)
        ),
        vol.Optional("main_power_sensor", default=""): cv.string,
        vol.Optional("devices", default=[]): [DEVICE_SCHEMA],
    },
    extra=vol.REMOVE_EXTRA,
)


class StromData:
    """Hält die Einstellungen und speichert sie dauerhaft."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.settings: dict[str, Any] = copy.deepcopy(DEFAULT_SETTINGS)

    async def async_load(self) -> None:
        stored = await self._store.async_load()
        if stored:
            try:
                self.settings = SETTINGS_SCHEMA(stored)
            except vol.Invalid as err:
                _LOGGER.warning("Gespeicherte Einstellungen ungültig, nutze Standard: %s", err)

    async def async_save(self, settings: dict[str, Any]) -> dict[str, Any]:
        self.settings = SETTINGS_SCHEMA(settings)
        await self._store.async_save(self.settings)
        self.hass.bus.async_fire(EVENT_SETTINGS_UPDATED, {})
        return self.settings


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Websocket-Befehle registrieren (einmalig)."""
    websocket_api.async_register_command(hass, ws_get_settings)
    websocket_api.async_register_command(hass, ws_save_settings)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Integration einrichten."""
    data = StromData(hass)
    await data.async_load()
    hass.data[DOMAIN] = data

    # Karte (JavaScript) ausliefern – statische Pfade lassen sich nicht
    # wieder abmelden, daher nur einmal pro HA-Laufzeit registrieren.
    if not hass.data.get(f"{DOMAIN}_static"):
        await hass.http.async_register_static_paths(
            [
                StaticPathConfig(
                    URL_BASE,
                    str(Path(__file__).parent / "frontend"),
                    cache_headers=False,
                )
            ]
        )
        hass.data[f"{DOMAIN}_static"] = True

    # Karte automatisch in jedem Dashboard verfügbar machen
    frontend.add_extra_js_url(hass, CARD_URL)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Integration entladen."""
    frontend.remove_extra_js_url(hass, CARD_URL)
    hass.data.pop(DOMAIN, None)
    return True


def _get_data(hass: HomeAssistant) -> StromData | None:
    return hass.data.get(DOMAIN)


@websocket_api.websocket_command({vol.Required("type"): "ha_strom/settings/get"})
@callback
def ws_get_settings(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Einstellungen an die Karte liefern."""
    data = _get_data(hass)
    if data is None:
        connection.send_error(msg["id"], "not_loaded", "HA-Strom ist nicht eingerichtet")
        return
    connection.send_result(
        msg["id"], {"settings": data.settings, "version": VERSION}
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "ha_strom/settings/save",
        vol.Required("settings"): dict,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save_settings(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Einstellungen aus der Karte speichern."""
    data = _get_data(hass)
    if data is None:
        connection.send_error(msg["id"], "not_loaded", "HA-Strom ist nicht eingerichtet")
        return
    try:
        settings = await data.async_save(msg["settings"])
    except vol.Invalid as err:
        connection.send_error(msg["id"], "invalid_format", str(err))
        return
    connection.send_result(msg["id"], {"settings": settings, "version": VERSION})
