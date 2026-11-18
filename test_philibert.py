import urllib.request
import re
from bs4 import BeautifulSoup
import json

def get_philibert_data(query="catan"):
    # 1. Search Philibert
    search_url = f"https://www.philibertnet.com/fr/recherche?search_query={urllib.parse.quote(query)}"
    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
    req = urllib.request.Request(search_url, headers=headers)
    with urllib.request.urlopen(req) as resp:
        html = resp.read().decode('utf-8', errors='ignore')
        
    # Find first product link
    match = re.search(r'href="(https://www\.philibertnet\.com/fr/[^"]+/[0-9]+-[^"]+\.html)"', html)
    if not match:
        return {"error": "Product not found"}
        
    prod_url = match.group(1)
    print(f"Product URL: {prod_url}")
    
    # 2. Get product page
    req2 = urllib.request.Request(prod_url, headers=headers)
    with urllib.request.urlopen(req2) as resp2:
        prod_html = resp2.read().decode('utf-8', errors='ignore')
        
    soup = BeautifulSoup(prod_html, 'html.parser')
    
    # Title
    title = soup.find('h1')
    title_text = title.text.strip() if title else ""
    
    # Image
    img_elem = soup.find('img', id='bigpic') or soup.find('img', class_='js-qv-product-cover')
    img_url = img_elem['src'] if img_elem and 'src' in img_elem.attrs else ""
    
    # Data sheet / Dimensions / Specs
    data_sheet = {}
    features = soup.find_all('section', class_='product-features')
    for feat in features:
        for dt, dd in zip(feat.find_all('dt'), feat.find_all('dd')):
            data_sheet[dt.text.strip()] = dd.text.strip()
            
    # Also look for table.table-data-sheet
    table = soup.find('table', class_='table-data-sheet')
    if table:
        for row in table.find_all('tr'):
            tds = row.find_all('td')
            if len(tds) >= 2:
                data_sheet[tds[0].text.strip()] = tds[1].text.strip()
                
    # Rules PDF link
    pdf_links = []
    for a in soup.find_all('a', href=True):
        if '.pdf' in a['href'].lower() or 'regle' in a['href'].lower() or 'télécharger' in a.text.lower():
            pdf_links.append({"text": a.text.strip(), "url": a['href']})
            
    # Description / components
    desc_elem = soup.find('div', class_='product-description') or soup.find('div', id='product-description')
    desc_text = desc_elem.text.strip() if desc_elem else ""
    
    return {
        "title": title_text,
        "product_url": prod_url,
        "image": img_url,
        "specifications": data_sheet,
        "pdf_links": pdf_links,
        "description_snippet": desc_text[:500]
    }

if __name__ == '__main__':
    data = get_philibert_data("catan")
    print(json.dumps(data, indent=2, ensure_ascii=False))
