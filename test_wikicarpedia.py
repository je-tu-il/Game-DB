import urllib.request
from bs4 import BeautifulSoup
import re

url = "https://wikicarpedia.com/index.php/Tile_Reference_(2nd_edition)"
headers = {'User-Agent': 'Mozilla/5.0'}
req = urllib.request.Request(url, headers=headers)
try:
    with urllib.request.urlopen(req) as resp:
        html = resp.read().decode('utf-8', errors='ignore')
    soup = BeautifulSoup(html, 'html.parser')
    images = []
    for img in soup.find_all('img'):
        src = img.get('src')
        if src and ('tile' in src.lower() or 'c2_' in src.lower() or 'images' in src):
            images.append("https://wikicarpedia.com" + src if src.startswith('/') else src)
    print("Found WikiCarpedia tile images:", len(images))
    for i in images[:5]:
        print(" -", i)
except Exception as e:
    print("WikiCarpedia error:", e)
