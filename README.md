# Einkaufsliste

Einkaufslisten für ALDI Süd, PENNY und Rossmann: je Laden eigene Liste, sortiert nach Laufweg, mit ungefähren Preisen. Wochenangebote für ALDI Süd und PENNY; Rossmann erlaubt keinen automatischen Abruf. Läuft im Browser, ohne Anmeldung.

## Webseite einschalten

1. **Settings → Pages → Source: GitHub Actions**. Im Gratis-Tarif muss das Repository öffentlich sein.
2. **Actions → Angebote laden und Seite veröffentlichen → Run workflow**.

Danach lädt der Workflow jeden Montag die neuen Angebote und veröffentlicht die Seite.

## Gemeinsam nutzen (optional)

Dieselbe Anleitung steht in der App unter **Hilfe**.

1. In [Firebase](https://console.firebase.google.com) ein Projekt anlegen und eine **Realtime Database** erstellen.
2. Unter **Regeln** den Inhalt von `datenbank-regeln.json` einfügen und veröffentlichen.
3. In der App unten rechts im Menü auf **Teilen** tippen, die Datenbank-Adresse eintragen, **Verbinden**, dann **Link zur Liste teilen**.

Wer den Link hat, kann die Liste lesen und ändern. Den Link nicht in dieses Repository schreiben.

## Ändern

`index.html` wird erzeugt. Änderungen in `quelle/` machen, dann dort `node test.js && python3 build_web.py` ausführen.

## Spracheingabe

Mikrofon im Eingabefeld antippen und Artikel nacheinander sagen. Die Erkennung macht der Browser, die Aufnahme kann dabei an dessen Anbieter gehen (Apple, Google). Ohne diese Funktion und immer auf iPhone und iPad (dort läuft die Erkennung nur einmal pro App-Start) hilft das Diktat der Tastatur.

## Bücherregal

Eigene App unter `buecher/` (Adresse der Seite plus `/buecher/`). Bücher per Strichcode, Foto oder ISBN aufnehmen, sortiert nach Genre oder Reihe, fehlende Bände blass mit Link zu Thalia und Amazon. Daten bleiben im Browser des Geräts, Sicherung über das Menü. Buchdaten kommen von der Deutschen Nationalbibliothek, Cover von Google Books und Open Library. Hier wird nichts erzeugt: Dateien direkt ändern, danach `node buecher/test.js`.
