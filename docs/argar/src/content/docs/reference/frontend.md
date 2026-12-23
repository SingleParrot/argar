---
title: Frontend
description: React-Frontend von Argar mit Vite und TypeScript.
---

Das Frontend liegt in `frontend/my-app/` und ist eine mit Vite erstellte React-Anwendung in TypeScript.

## Tech-Stack

| Paket | Version | Zweck |
| :-- | :-- | :-- |
| `react` / `react-dom` | `^19.3.1` | UI-Bibliothek |
| `vite` | `^8.4.5` | Dev-Server und Build-Tool |
| `typescript` | `~6.0.3` | Typprüfung |
| `@vitejs/plugin-react` | `^6.3.1` | React-Unterstützung für Vite |
| `eslint` | `^10.17.0` | Linting |

## Befehle

Alle Befehle werden im Verzeichnis `frontend/my-app/` ausgeführt:

| Befehl | Beschreibung |
| :-- | :-- |
| `npm install` | Abhängigkeiten installieren |
| `npm run dev` | Vite-Dev-Server starten (Standard: `http://localhost:5173`) |
| `npm run build` | TypeScript prüfen (`tsc -b`) und Produktions-Build nach `dist/` erzeugen |
| `npm run preview` | Produktions-Build lokal ansehen |
| `npm run lint` | ESLint ausführen |

## Projektstruktur

```text
frontend/my-app/
├── index.html                      # HTML-Einstiegspunkt (Titel: "my-app")
├── vite.config.ts                  # Vite-Konfiguration (React-Plugin, Devtools)
├── eslint.config.js                # ESLint-Konfiguration
├── tsconfig.json                   # Projekt-Referenzen
├── tsconfig.app.json               # TS-Konfiguration für src/
├── tsconfig.node.json              # TS-Konfiguration für Node/Vite-Dateien
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── main.tsx                    # React-Root, rendert <App /> in #root
    ├── App.tsx                     # Bindet die Chat-Seite ein
    ├── App.css                     # Styles der App
    ├── index.css                   # Globale Styles
    ├── assets/                     # Statische Assets
    ├── components/
    │   └── bar/navbar.tsx          # (noch leer) geplante Navigationsleiste
    └── pages/
        └── chat/chat.tsx           # Chat-Seite: zeigt aktuell nur die Überschrift
```

## Aktueller Stand

- `App.tsx` rendert ausschließlich die `Chat`-Komponente aus `src/pages/chat/chat.tsx`.
- Die Chat-Komponente zeigt bisher nur `<h1>Chat with Argar</h1>` und ist noch nicht mit dem Go-Backend verbunden.
- `src/components/bar/navbar.tsx` ist eine leere Datei und noch nicht eingebunden.
- Es gibt noch kein Routing, keinen API-Client und keine Zustandsverwaltung.
- Der Seitentitel in `index.html` ist noch `my-app`.
- Die CSS-Dateien enthalten noch das Template-Design von Vite/React.

## Bezug zum Backend

Das Go-Backend läuft auf `http://localhost:8080` und stellt bisher nur `GET /health` bereit (siehe [Go Backend](/reference/go-backend/)). Zukünftige Chat-Anfragen des Frontends sollen gegen die geplanten Config- und Chat-Endpunkte des Backends laufen.
