with open("e:/Reste/PROJET_PERSO/Game db/inspect_details.py") as f:
    pass

import urllib.request
import re

url = "https://www.philibertnet.com/fr/kosmos/10772-catane-3558380126133.html"
headers = {'User-Agent': 'Mozilla/5.0'}
req = urllib.request.Request(url, headers=headers)
with urllib.request.urlopen(req) as resp:
    html = resp.read().decode('utf-8', errors='ignore')

# find any occurrence of 'dimension', 'taille', 'cm', 'poids', 'g', 'kg'
lines = [line.strip() for line in html.split('\n') if any(w in line.lower() for w in ['dimension', 'poids', 'format', 'largeur', 'hauteur'])]
for l in lines[:20]:
    print(l)
