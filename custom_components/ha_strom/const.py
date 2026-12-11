"""Konstanten für HA-Strom."""

DOMAIN = "ha_strom"
NAME = "HA-Strom"
VERSION = "1.14.0"

STORAGE_KEY = f"{DOMAIN}.settings"
BACKUP_STORAGE_KEY = f"{DOMAIN}.ftp_backup"
METER_STORAGE_KEY = f"{DOMAIN}.meter"
STORAGE_VERSION = 1

URL_BASE = "/ha_strom_static"
CARD_FILENAME = "ha-strom-card.js"

EVENT_SETTINGS_UPDATED = f"{DOMAIN}_settings_updated"

DEFAULT_SETTINGS: dict = {
    "title": "Stromverbrauch",
    "total_source": "meter",
    "main_sensors": [],
    "main_power_sensor": "",
    "main_power_sensors": [],
    "price_ct": 35.0,
    "base_fee_month": 0.0,
    "chart_type": "bar",
    "fill_gaps": True,
    "filter_enabled": True,
    "max_device_kw": 3.7,
    "max_main_kw": 15.0,
    "devices": [],
}
