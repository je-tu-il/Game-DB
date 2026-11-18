import urllib.request
import re
from bs4 import BeautifulSoup
import json

url = "https://www.philibertnet.com/fr/kosmos/10772-catane-3558380126133.html"
headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}
req = urllib.request.Request(url, headers=headers)
with urllib.request.urlopen(req) as resp:
    html = resp.read().decode('utf-8', errors='ignore')

soup = BeautifulSoup(html, 'html.parser')

# Title
title = soup.find('h1')
print("Title:", title.text.strip() if title else "")

# Images
images = []
for img in soup.find_all('img'):
    src = img.get('src') or img.get('data-image-large-src') or img.get('data-src')
    if src and ('product' in src or 'p/' in src) and src not in images:
        images.append(src)
print("Images count:", len(images))
print("Sample images:", images[:3])

# Technical Specs & Dimensions
specs = {}
for dt, dd in zip(soup.find_all('dt', class_='name'), soup.find_all('dd', class_='value')):
    specs[dt.text.strip()] = dd.text.strip()

for tr in soup.find_all('tr'):
    tds = tr.find_all('td')
    if len(tds) >= 2:
        specs[tds[0].text.strip()] = tds[1].text.strip()

print("Specs:", json.dumps(specs, indent=2, ensure_ascii=False))

# Rules / Documents / Attachments
attachments = []
for a in soup.find_all('a', href=True):
    href = a['href']
    if 'attachment' in href or '.pdf' in href.lower() or 'regle' in href.lower():
        attachments.append({"text": a.text.strip(), "url": href})
print("PDF / Attachments:", attachments)

# Description & Component details
desc = soup.find('div', class_='product-description')
if desc:
    print("Description length:", len(desc.text))
    # look for 'Contenu'
    contenu_match = re.search(r'(Contenu.*?)(?=Caractéristiques|$)', desc.text, re.DOTALL | re.IGNORECASE)
    if contenu_match:
        print("Contenu / Composants:")
        print(contenu_match.group(1).strip()[:400])
