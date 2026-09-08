"""oui-data.js を IEEE の公式レジストリ CSV から再生成するスクリプト。

使い方:
  curl -L -o oui_ma-l.csv https://standards-oui.ieee.org/oui/oui.csv
  curl -L -o oui_ma-m.csv https://standards-oui.ieee.org/oui28/mam.csv
  curl -L -o oui_ma-s.csv https://standards-oui.ieee.org/oui36/oui36.csv
  python build_data.py
"""
import csv
import json
import sys

def load(path, prefix_len):
    entries = {}
    with open(path, encoding='utf-8-sig', newline='') as f:
        reader = csv.DictReader(f)
        for row in reader:
            assignment = row['Assignment'].strip().upper()
            org = row['Organization Name'].strip()
            if not assignment or not org:
                continue
            if len(assignment) != prefix_len:
                continue
            entries[assignment] = org
    return entries

ma_l = load('oui_ma-l.csv', 6)
ma_m = load('oui_ma-m.csv', 7)
ma_s = load('oui_ma-s.csv', 9)

print(f"MA-L: {len(ma_l)} entries", file=sys.stderr)
print(f"MA-M: {len(ma_m)} entries", file=sys.stderr)
print(f"MA-S: {len(ma_s)} entries", file=sys.stderr)

data = {
    "l": ma_l,  # 24-bit / 6 hex chars
    "m": ma_m,  # 28-bit / 7 hex chars
    "s": ma_s,  # 36-bit / 9 hex chars
}

with open('oui-data.js', 'w', encoding='utf-8') as f:
    f.write('// IEEE OUI vendor database (MA-L/MA-M/MA-S), generated from standards-oui.ieee.org\n')
    f.write('window.OUI_DATA = ')
    json.dump(data, f, ensure_ascii=False, separators=(',', ':'))
    f.write(';\n')

print("Wrote oui-data.js", file=sys.stderr)
