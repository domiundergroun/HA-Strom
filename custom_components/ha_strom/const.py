"""Konstanten für HA-Strom."""

DOMAIN = "ha_strom"
NAME = "HA-Strom"
VERSION = "1.0.0"

STORAGE_KEY = f"{DOMAIN}.settings"
STORAGE_VERSION = 1

URL_BASE = "/ha_strom_static"
CARD_FILENAME = "ha-strom-card.js"

EVENT_SETTINGS_UPDATED = f"{DOMAIN}_settings_updated"

DEFAULT_SETTINGS: dict = {
    "title": "Stromverbrauch",
    "main_sensors": [],
    "price_ct": 35.0,
    "base_fee_month": 0.0,
    "main_power_sensor": "",
    "devices": [],
}
