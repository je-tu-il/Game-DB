import urllib.request
from bs4 import BeautifulSoup
import re

url = "https://www.philibertnet.com/fr/kosmos/10772-catane-3558380126133.html"
headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}
req = urllib.request.Request(url, headers=headers)
with urllib.request.urlopen(req) as resp:
    html = resp.read().decode('utf-8', errors='ignore')

soup = BeautifulSoup(html, 'html.parser')

# Check JSON-LD schema
scripts = soup.find_all('script', type='application/ld+json')
print("JSON-LD found:", len(scripts))
for s in scripts:
    print(s.string[:500] if s.string else "")
    print("---")

# Find images
for img in soup.find_all('img'):
    print("IMG:", img.attrs)

# Find dimensions or characteristics
for d in soup.find_all(['div', 'dl', 'table', 'span', 'p']):
    txt = d.text
    if 'dimensions' in txt.lower() or 'poids' in txt.lower() or 'cm' in txt.lower():
        # print specific small elements
        if len(txt.strip()) < 150:
            print("DIM MATCH:", txt.strip().replace('\n', ' '))
