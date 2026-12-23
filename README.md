# ⚡ HA-Strom

<img src="custom_components/ha_strom/brand/icon.png" width="96" align="right">

Übersichtskarte für den Stromverbrauch in Home Assistant: Gesamtverbrauch der Wohnung (auch 3 Phasen L1/L2/L3), darunter die einzelnen Geräte – jeweils mit kWh und Kosten.

- **Tag / Monat / Jahr / eigener Zeitraum** per Tastendruck; Tage, Monate und Jahre mit Pfeilen durchblättern
- **Diagramm wählbar**: Balken (gestapelt nach Geräten), Linie oder Torte – in den Einstellungen unter „Allgemein“, jeweils mit Tooltip
- **Live-Verbrauch** pro Gerät und für die Wohnung (W), aktualisiert sich von selbst; nicht erreichbare Steckdosen stehen als „offline“ da, alte Werte tragen ihr Alter. Der passende Leistungssensor wird automatisch gefunden (z. B. Tasmota „ENERGY Total“ → „ENERGY Power“, Shelly), kann aber auch von Hand gewählt werden
- **Geräte-Übersicht**: Gerät antippen öffnet ein eigenes Fenster mit Tagesverlauf (kWh je Stunde + Leistungskurve), Verbrauch, Kosten, Spitze und Vergleich zum gleichen Zeitpunkt des Vortags; oben Tag / Woche / Monat / Jahr / eigener Zeitraum mit Pfeilen zum Blättern
- **Lücken des Gesamtzählers füllen**: wo der Zähler noch keine Daten hat (z. B. vor dem Einbau), wird automatisch die Summe der Geräte genommen
- **Sensor wechseln ohne Datenverlust**: wechselt ein Gerät den Sensor, bleiben seine bisherigen Werte erhalten; ein Sensor, der vorher zu einem anderen Gerät gehörte, zählt beim neuen Gerät erst ab dem Wechsel
- **Mehrere Sensoren je Gerät**: z. B. ein Induktionskochfeld über zwei Kanäle eines Meross-Zählers – kWh, Kosten und Live-Leistung werden zusammengezählt
- **Symbol-Katalog**: über 60 Symbole zum Antippen; passende Symbole werden automatisch nach dem Gerätenamen gewählt (z. B. 3D-Drucker, Beamer, Weihnachtsbeleuchtung, Netzwerk, Kühlschrank …)
- **Mini-Karte breit „HA-Strom Mini (breit)“**: über die ganze Breite (4 Kacheln) mit Tagesverlauf und Abstand zur nächsten Karte
- **Mini-Karte „HA-Strom Mini“**: Stromverbrauch heute in kWh und € plus aktueller Gesamtverbrauch in W – antippen öffnet die große Übersicht
- **Stromzähler-Abgleich** (Symbol neben dem Zahnrad): Zählerstände vom Hausstromzähler eintragen und speichern, erwarteter Zählerstand jetzt (letzte Ablesung + gemessener Verbrauch), Abweichung je Ablesung und automatisch gespeicherter Zählerstand zu jedem Monatsersten
- **Zahnrad oben rechts**: Stromzähler (1–3 Phasen), Live-Leistung, Geräte (Name, Sensor, Icon, Farbe), Strompreis in ct/kWh, optionale Grundgebühr
- Gesamtverbrauch wahlweise aus **Gesamtzähler**, **Summe der Geräte** oder dem **Energie-Dashboard** von Home Assistant
- Zähler und Geräte mit einem Klick **aus dem Energie-Dashboard importieren**
- **Tasmota-Steckdosen**: Meldetakt aller Steckdosen auslesen und mit einem Klick umstellen, damit Live-Werte sofort ankommen ([mehr dazu](#tasmota-steckdosen))
- **Schutz vor Fehlwerten**: Zählersprünge (z. B. nach dem Umstecken einer Steckdose) und unmögliche Werte werden erkannt und weggelassen. War eine Steckdose nur ohne WLAN, wird der nachgemeldete Verbrauch auf die fehlenden Stunden verteilt
- **Messwerte bearbeiten**: einzelne Stundenwerte ansehen, ändern oder löschen, Ausreißer automatisch suchen und in der Datenbank auf 0 setzen
- **Sicherung als ZIP** herunterladen und wieder einspielen (Zähler, Geräte, Strompreis, alle Einstellungen)
- **Automatisches Backup aufs NAS** per FTP/FTPS, täglich oder wöchentlich, alte Sicherungen werden aufgeräumt – wie beim Kochbuch
- Alle Bereiche der Einstellungen einklappbar
- „Sonstige Verbraucher“ = Gesamt minus erfasste Geräte
- Energie-Sensoren (kWh) und Leistungs-Sensoren (W) werden unterstützt – Daten kommen aus der Langzeit-Statistik von Home Assistant
- Eigenes Logo unter *Geräte & Dienste* (ab HA 2026.3)

| Tag | Jahr | Gerät antippen | Einstellungen |
|---|---|---|---|
| ![](images/1_heute_dunkel.png) | ![](images/3_jahr.png) | ![](images/geraet.png) | ![](images/7_einstellungen.png) |

## Installation

**HACS:** HACS → ⋮ → Benutzerdefinierte Repositories → `https://github.com/domiundergroun/HA-Strom` (Typ *Integration*) → „HA-Strom“ installieren → Home Assistant neu starten.

**Manuell:** Ordner `custom_components/ha_strom` nach `/config/custom_components/` kopieren und neu starten.

Danach:
1. *Einstellungen → Geräte & Dienste → Integration hinzufügen → „HA-Strom“*
2. Dashboard bearbeiten → *Karte hinzufügen* → **HA-Strom** (oder YAML: `type: custom:ha-strom-card`)
   - Kompakt: **HA-Strom Mini** (`type: custom:ha-strom-mini-card`) oder **HA-Strom Mini (breit)** (`type: custom:ha-strom-mini-wide-card`). Optional `navigation_path: /dashboard-strom/0`, falls der Klick statt des Fensters eine eigene Dashboard-Seite öffnen soll.
3. Auf das ⚙️ in der Karte tippen und Zähler, Geräte und Strompreis einstellen.

> Die Sensoren brauchen eine `state_class` (z. B. `total_increasing`), sonst speichert Home Assistant keine Statistik. Die Einstellungs-Maske markiert solche Sensoren mit ⚠.
> Speichern der Einstellungen, Backups und das Ändern von Messwerten sind Administratoren vorbehalten. Geänderte Messwerte werden direkt in der Statistik-Datenbank angepasst (wie unter Entwicklerwerkzeuge → Statistiken).

## Tasmota-Steckdosen

Ab Werk meldet eine Tasmota-Steckdose nur alle 5 Minuten. Was das ausmacht (nachgerechnet mit zehn Geräten über 14 Tage):

| | ab Werk (alle 5 Minuten) | empfohlen (60 Sekunden + sofort ab 20 W) |
|---|---|---|
| Verbrauch am Tag | 0,06 % daneben | 0,04 % daneben |
| Live-Werte | bis zu 5 Minuten alt | Änderungen nach wenigen Sekunden |
| 2-kW-Gerät läuft über die volle Stunde | bis zu 166 Wh in der falschen Stunde | bis zu 33 Wh |

Die kWh stimmen auch ab Werk, weil der Zähler in der Steckdose durchläuft. Umstellen kannst du den Takt unter ⚙️ → **Tasmota-Steckdosen** (braucht die Tasmota-Integration über MQTT und Administrator-Rechte) oder von Hand in der Konsole der Steckdose: `Backlog TelePeriod 60; PowerDelta 120`.

<img src="images/tasmota.png" width="300" alt="Bereich Tasmota-Steckdosen in den Einstellungen">

- **Den richtigen Sensor nehmen:** am genauesten ist „ENERGY Total“. „ENERGY Today“ springt täglich auf 0, „ENERGY Power“ ist nur eine Momentaufnahme. HA-Strom weist darauf hin und stellt auf Wunsch um.
- **Minuswerte nach dem Umstecken:** Tasmota sichert den Zählerstand nur um Mitternacht. Ohne Strom vergisst die Steckdose den Verbrauch seit Mitternacht, und Home Assistant rechnet den Rücksprung als Minus-Verbrauch. Wie herum der Stecker steckt, spielt keine Rolle. HA-Strom lässt solche Sprünge weg; dauerhaft beheben kannst du sie unter ⚙️ → *Messwerte bearbeiten* → *Jetzt suchen*.

## Changelog
- **1.15.0** – Alles geprüft und überarbeitet
  - **Tasmota:** neuer Bereich in den Einstellungen zum Auslesen und Umstellen des Meldetakts; Hinweis auf den genaueren Sensor derselben Steckdose; Alter der Live-Werte, „offline“ statt eingefrorener Werte; weitere Tasmota-Steckdosen mit einem Klick hinzufügen
  - **Rechenfehler behoben:** nach einem Ausfall des Gesamtzählers wurde Verbrauch doppelt gezählt; Monats- und Jahresansicht zeigten für denselben Monat verschiedene Werte; die laufende Stunde zählte in der Jahresansicht doppelt; der Vergleich mit dem Vortag nahm die ganze laufende Stunde statt des gleichen Zeitpunkts; beim Wechsel des Sensors derselben Steckdose zählte die Vergangenheit doppelt; Durchschnitt pro Tag zählte Tage vor Beginn der Aufzeichnung mit
  - **Nachmeldungen** nach einem WLAN-Ausfall landen in den richtigen Stunden statt als „zu hoch“ wegzufallen
  - **Verbindung:** nach einem Neustart von Home Assistant oder einer Pause am Handy lädt die Karte von selbst neu, offene Fenster zeigen weiter Live-Werte; geänderte Einstellungen erscheinen sofort auf allen offenen Dashboards
  - **Schneller:** Monat und Jahr laden rund zehnmal weniger Daten, die Karte rechnet nur noch bei Änderungen ihrer eigenen Sensoren
  - **Handy:** Tabellen passen in die Breite, Fenster liegen nicht mehr unter Status- und Navigationsleiste der App
  - Mini-Karte passt genau in eine Kachel und rechnet die Grundgebühr mit; Geräte in den Einstellungen einzeln einklappbar; „Umgesteckt am“ beim Sensorwechsel
- **1.14.0** – Geräte-Übersicht: Klick auf ein Gerät öffnet ein Fenster mit Tagesverlauf (Balken je Stunde, Leistungskurve aus 5-Minuten-Werten), Kennzahlen (Verbrauch, Kosten, Spitze, Vergleich zum Vortag/Vorwoche/Vormonat/Vorjahr) und Zeitraumwahl Tag/Woche/Monat/Jahr/eigener Zeitraum
- **1.13.0** – Zeiten ohne Daten vom Gesamtzähler (z. B. vor dem Einbau) werden mit der Summe der Geräte gefüllt; Hinweis im Gesamtfeld und Tooltip; abschaltbar unter Gesamtverbrauch; gilt auch für den Zählerabgleich
- **1.12.0** – Sensor-Verlauf je Gerät: beim Sensorwechsel bleiben die bisherigen Werte des Geräts erhalten, umgehängte Sensoren zählen beim neuen Gerät erst ab dem Wechsel; Hinweise dazu in den Einstellungen
- **1.11.1** – Fehler behoben: „Gerät hinzufügen“ und „Geräte aus Energie-Dashboard importieren“ funktionierten in v1.11.0 nicht
- **1.11.0** – Geräte können mehrere Sensoren haben (z. B. Induktionskochfeld über 2 Kanäle), Werte werden zusammengezählt; bessere Zuordnung der Leistungssensoren bei Mehrkanal-Zählern; Symbol „Induktionskochfeld“
- **1.10.0** – Stromzähler-Abgleich: Zählerstände eintragen und speichern, erwarteter Zählerstand, Abweichungen, Zählerstand am Monatsersten (automatisch gespeichert); Zählerstände sind Teil der ZIP-Sicherung
- **1.9.0** – Live-Leistung der Wohnung aus mehreren Leistungssensoren (z. B. Meross 3-Phasen-Zähler L1/L2/L3), Summe auf der Startseite, Live-Wert je Phase in den Phasen-Kacheln, „Werte umkehren“ bei verdrehtem Stromwandler
- **1.8.0** – Diagrammart in den Einstellungen wählbar: Balken, Linie (Gesamt mit Fläche + größte Geräte) oder Torte (Ring mit Anteilen und Legende)
- **1.7.1** – Tage mit Pfeilen durchschalten (heute, gestern, …); Zeitraum-Taste nur noch als Kalendersymbol; breite Ansicht: Zahnrad ganz rechts; Hinweis „kWh … · Leistung jetzt“ und ct/kWh-Zeile unten entfernt
- **1.7.0** – Monatsansicht mit Monatsnamen (z. B. „November 2026“) und Pfeilen zum Vor- und Zurückblättern; Angaben bei den Geräten passen sich dem Zeitraum an („% im Monat“ statt „% von heute“)
- **1.6.1** – Tooltip im Diagramm gut lesbar (neben dem Balken, heller Hintergrund, größere Schrift, inkl. „Sonstige“); hellere Flächen für bessere Lesbarkeit; Balken gestapelt mit dem größten Verbraucher unten
- **1.6.0** – Symbol-Katalog mit automatischer Zuordnung nach Gerätename; Blitz bleibt in der Mini-Karte auch auf dem Handy; neue Karte „HA-Strom Mini (breit)“ über 4 Kacheln mit Tagesverlauf und Abstand nach unten
- **1.5.0** – Breite Ansicht (z. B. Panel- oder Tablet-Dashboard): Zeitraum-Tasten in der Kopfzeile, Zusammenfassung links neben einem höheren Diagramm, Geräte als Kacheln in mehreren Spalten
- **1.4.2** – Mini-Karte passt sich der Breite an: auf dem Handy (halbe Breite) zweizeilig, mittlere Breite ohne Symbol, breit wie bisher
- **1.4.1** – Mini-Karte: ohne Überschrift und Pfeil, Live-Gesamtverbrauch der Wohnung groß rechts
- **1.4.0** – Live-Verbrauch (W) pro Gerät, für „Sonstige“ und die Wohnung; Leistungssensoren werden automatisch erkannt (gleiches Gerät oder ähnlicher Name), Auswahl „Live-Leistung“ pro Gerät in den Einstellungen; Live-Werte aktualisieren sich ohne Neuladen
- **1.3.1** – Ruhigeres Design: Karten und Einstellungen nutzen die Farben des Home-Assistant-Designs, nur noch dezenter Bernstein-Akzent; gedämpfte Standardfarben für neue Geräte
- **1.3.0** – Neue Mini-Karte „HA-Strom Mini“: Tagesverbrauch in kWh und €, Antippen öffnet die große Übersicht als Fenster
- **1.2.0** – Backup-System wie beim Kochbuch: Sicherung als ZIP herunterladen/einspielen, automatisches Backup per FTP/FTPS aufs Netzwerklaufwerk (täglich/wöchentlich, Uhrzeit, Anzahl aufbewahren, Verbindung testen, Jetzt sichern)
- **1.1.0** – Quelle für Gesamtverbrauch wählbar (Zähler / Geräte / Energie-Dashboard), Import aus dem Energie-Dashboard, Fehlwert-Schutz, Messwert-Editor mit Ausreißer-Suche, Backup-System, einklappbare Einstellungen
- **1.0.0** – Erste Version
