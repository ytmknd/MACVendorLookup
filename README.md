# MAC Vendor Lookup

A tiny, offline, client-side web app that identifies the vendor (manufacturer) of a device from its MAC address. Paste one or many MAC addresses and instantly see which company registered each address block — no server, no network calls, no tracking.

**→ [Try it live](https://ytmknd.github.io/MACVendorLookup/)** — runs entirely in your browser.

## Features

- **100% client-side** — all parsing and lookups run in the browser with plain JavaScript. Nothing is ever sent over the network.
- **Bulk input** — paste multiple MAC addresses at once, one per line or mixed with spaces/commas.
- **Flexible formats** — accepts colon-separated (`00:1A:2B:3C:4D:5E`), hyphen-separated (`00-50-56-C0-00-08`), Cisco dot notation (`0242.ac11.0002`), and plain hex (`3c5ab4112233`).
- **Full IEEE registry coverage** — bundles all three IEEE Registration Authority assignment blocks:
  - **MA-L** (24-bit / `/24`, the classic 6-hex-digit OUI)
  - **MA-M** (28-bit / `/28`)
  - **MA-S** (36-bit / `/36`)
  
  Lookups automatically match the most specific block first (MA-S, then MA-M, then MA-L).
- **Special address detection** — flags multicast/broadcast addresses and locally administered addresses (e.g. randomized MACs, virtual machine NICs, Docker's `02:42:...` range) instead of guessing a vendor for them.
- **Internationalized UI** — automatically displays in Japanese when the browser's language is set to Japanese, and in English otherwise.
- **Dark mode aware** — follows the OS/browser color scheme.

## Usage

Use the hosted version at **<https://ytmknd.github.io/MACVendorLookup/>**, or clone the repository and open `index.html` in any modern browser (double-click it, or drag it into a browser window). No build step, no install, no server required — either way, lookups happen locally in your browser.

1. Paste one or more MAC addresses into the text area.
2. Click **Look up vendor** (or **Look up vendor** button equivalent in your language).
3. Results appear in a table below, with the matched vendor name and which IEEE registry block matched.

## Project structure

| File | Purpose |
|---|---|
| `index.html` | Page markup and styles |
| `app.js` | MAC address parsing, normalization, and vendor lookup logic |
| `i18n.js` | UI strings for English/Japanese and browser-language detection |
| `oui-data.js` | Offline vendor database (generated — see below) |
| `build_data.py` | Script to regenerate `oui-data.js` from the IEEE's public registry files |

## Updating the vendor database

The IEEE registries are updated regularly as new blocks are assigned. To refresh `oui-data.js` with the latest data:

```bash
curl -L -o oui_ma-l.csv https://standards-oui.ieee.org/oui/oui.csv
curl -L -o oui_ma-m.csv https://standards-oui.ieee.org/oui28/mam.csv
curl -L -o oui_ma-s.csv https://standards-oui.ieee.org/oui36/oui36.csv
python build_data.py
```

This reads the three CSV files and regenerates `oui-data.js`. The intermediate CSV files can be deleted afterward — only `oui-data.js` is needed by the app.

## Privacy

This tool performs no network requests at runtime. The vendor database is embedded locally in `oui-data.js` and loaded directly by the browser; no MAC address you enter is ever transmitted anywhere.

## License / data source

Vendor data is derived from the IEEE Registration Authority's publicly available assignment listings (`standards-oui.ieee.org`). Refer to IEEE's own terms for redistribution of that data.
