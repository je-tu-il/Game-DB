import urllib.request
import re

url = "https://www.philibertnet.com/fr/recherche?search_query=carcassonne"
headers = {'User-Agent': 'Mozilla/5.0'}
req = urllib.request.Request(url, headers=headers)
with urllib.request.urlopen(req) as resp:
    html = resp.read().decode('utf-8', errors='ignore')

links = set(re.findall(r'href="([^"]+carcassonne[^"]+\.html)"', html, re.IGNORECASE))
for l in list(links)[:10]:
    print(l)
