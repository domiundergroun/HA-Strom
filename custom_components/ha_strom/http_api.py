"""HTTP-Schnittstelle: Sicherung herunterladen und einspielen (wie beim Kochbuch)."""

from __future__ import annotations

import logging
import os
import tempfile
from http import HTTPStatus
from urllib.parse import quote

from aiohttp import web

from homeassistant.components.http import KEY_HASS, HomeAssistantView
from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from .backup import FILE_PREFIX
from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

MAX_UPLOAD = 20 * 1024 * 1024  # 20 MB


def _error(message: str, status: int = HTTPStatus.BAD_REQUEST) -> web.Response:
    return web.json_response({"message": message}, status=status)


def _download(content: bytes, filename: str, mime: str) -> web.Response:
    return web.Response(
        body=content,
        content_type=mime,
        headers={
            "Content-Disposition": f"attachment; filename*=UTF-8''{quote(filename)}",
            "Cache-Control": "no-store",
        },
    )


async def _receive(request: web.Request) -> str:
    """Speichert den Anfragetext in einer temporären Datei."""
    hass: HomeAssistant = request.app[KEY_HASS]
    fd, path = await hass.async_add_executor_job(tempfile.mkstemp, ".ha_strom")
    size = 0
    try:
        with os.fdopen(fd, "wb") as file:
            async for chunk in request.content.iter_chunked(256 * 1024):
                size += len(chunk)
                if size > MAX_UPLOAD:
                    raise ValueError("Die Datei ist zu groß")
                await hass.async_add_executor_job(file.write, chunk)
    except Exception:
        await hass.async_add_executor_job(os.remove, path)
        raise
    if not size:
        await hass.async_add_executor_job(os.remove, path)
        raise ValueError("Die Datei ist leer")
    return path


class HaStromBackupView(HomeAssistantView):
    """Komplette Sicherung herunterladen oder einspielen (nur Administratoren)."""

    url = "/api/ha_strom/backup"
    name = "api:ha_strom:backup"
    requires_auth = True

    async def get(self, request: web.Request) -> web.Response:
        if not request["hass_user"].is_admin:
            return _error("Nur für Administratoren", HTTPStatus.FORBIDDEN)
        hass: HomeAssistant = request.app[KEY_HASS]
        data = hass.data.get(DOMAIN)
        if data is None:
            return _error("HA-Strom ist nicht eingerichtet", HTTPStatus.SERVICE_UNAVAILABLE)
        content = await data.async_build_backup()
        name = f"{FILE_PREFIX}{dt_util.now():%Y-%m-%d_%H%M}.zip"
        return _download(content, name, "application/zip")

    async def post(self, request: web.Request) -> web.Response:
        if not request["hass_user"].is_admin:
            return _error("Nur für Administratoren", HTTPStatus.FORBIDDEN)
        hass: HomeAssistant = request.app[KEY_HASS]
        data = hass.data.get(DOMAIN)
        if data is None:
            return _error("HA-Strom ist nicht eingerichtet", HTTPStatus.SERVICE_UNAVAILABLE)
        try:
            path = await _receive(request)
        except ValueError as err:
            return _error(str(err))
        try:
            result = await data.async_restore_backup(path)
        except ValueError as err:
            return _error(str(err))
        except Exception:  # noqa: BLE001
            _LOGGER.exception("Sicherung konnte nicht eingespielt werden")
            return _error("Die Sicherung konnte nicht eingespielt werden", HTTPStatus.INTERNAL_SERVER_ERROR)
        finally:
            await hass.async_add_executor_job(os.remove, path)
        return web.json_response(result)
