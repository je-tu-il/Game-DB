import urllib.request
import re
from bs4 import BeautifulSoup

url = "https://www.philibertnet.com/fr/hans-im-gluck/100868-carcassonne-v3-3558380082729.html"
headers = {'User-Agent': 'Mozilla/5.0'}
req = urllib.request.Request(url, headers=headers)
with urllib.request.urlopen(req) as resp:
    html = resp.read().decode('utf-8', errors='ignore')

soup = BeautifulSoup(html, 'html.parser')
for a in soup.find_all('a', href=True):
    if 'attachment' in a['href'] or '.pdf' in a['href'].lower() or 'regle' in a['href'].lower():
        print(a.text.strip(), "->", a['href'])
