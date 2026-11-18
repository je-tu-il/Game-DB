import urllib.request
import urllib.parse
import re

url = "https://www.philibertnet.com/fr/recherche?search_query=catan"
headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}
req = urllib.request.Request(url, headers=headers)
with urllib.request.urlopen(req) as resp:
    html = resp.read().decode('utf-8', errors='ignore')

print("Length of HTML:", len(html))
links = re.findall(r'href="(https://www\.philibertnet\.com/fr/[^"]+)"', html)
product_links = [l for l in set(links) if '.html' in l and ('catan' in l.lower() or 'jeu' in l.lower())]
print("Found links:", product_links[:5])
