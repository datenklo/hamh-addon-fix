# Home Assistant Matter Hub — Ingress Fix

Fork der Add-on-Definition von t0bst4r/home-assistant-addons (hamh, v3.0.4),
gepatcht fuer HA Core 2026.12.x-Ingress.

## Problem
HA Core setzt bei Ingress ZWEI Header auf denselben Wert:
`x-ingress-path` UND `x-forwarded-prefix` (components/hassio/ingress.py, `_init_header`).
HAMH 3.0.4 wendet beide Middlewares an (`supportIngress` + `supportProxyLocation`)
und haengt den Praefix doppelt an -> HTTP 400 auf JEDE Anfrage:
`URL / does not match base url /api/hassio_ingress/<token>/api/hassio_ingress/<token>`

## Fix
Drei Zeilen in `dist/backend/cli.js` (Bundle), in `supportProxyLocation`:

```js
if (req.baseUrl && (req.baseUrl === prefix || req.baseUrl.endsWith(prefix))) {
  return next();
}
```

Wenn `supportIngress` den Praefix schon angewendet hat, wird
`supportProxyLocation` uebersprungen. Reverse-Proxy-Betrieb (nur
`x-forwarded-prefix`) bleibt unveraendert.

## Daten
Kein Datenverlust: /config/data (app-Storage + matter-js-Storage) wird 1:1
von der alten Instanz nach /app_configs/<neu>_hamh/data kopiert.
Pairing (Fabric-Credentials) bleibt erhalten.
