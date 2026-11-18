import urllib.request
import re

url = "https://www.philibertnet.com/fr/recherche?search_query=catan"
headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}
req = urllib.request.Request(url, headers=headers)
with urllib.request.urlopen(req) as resp:
    html = resp.read().decode('utf-8', errors='ignore')

# Print matches of product-title or similar
matches = re.findall(r'<a[^>]+href="([^"]+)"[^>]*>.*?catan.*?</a>', html, re.IGNORECASE | re.DOTALL)
print(f"Direct catan text links ({len(matches)}):")
for m in matches[:5]:
    print(" -", m)

links = re.findall(r'href="([^"]+)"', html)
print(f"Total hrefs: {len(links)}")
sample_phili = [l for l in links if 'catan' in l.lower()]
print(f"Hrefs containing catan ({len(sample_phili)}):")
for s in sample_phili[:5]:
    print(" *", s)
