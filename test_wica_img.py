import urllib.request
from bs4 import BeautifulSoup

url = "https://wikicarpedia.com/index.php/Tile_Reference_(2nd_edition)"
headers = {'User-Agent': 'Mozilla/5.0'}
req = urllib.request.Request(url, headers=headers)
with urllib.request.urlopen(req) as resp:
    html = resp.read().decode('utf-8', errors='ignore')

soup = BeautifulSoup(html, 'html.parser')
imgs = [img['src'] for img in soup.find_all('img') if 'src' in img.attrs]
print(f"Total img tags: {len(imgs)}")
for im in imgs[:8]:
    print(im)
