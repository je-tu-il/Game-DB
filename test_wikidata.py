import urllib.request
import urllib.parse
import json

sparql = """
SELECT ?game ?gameLabel ?image ?bggId ?pubDate WHERE {
  ?game wdt:P31/wdt:P279* wd:Q131436.
  ?game wdt:P1274 ?bggId.
  OPTIONAL { ?game wdt:P18 ?image. }
  OPTIONAL { ?game wdt:P577 ?pubDate. }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "fr,en". }
}
LIMIT 5
"""

url = 'https://query.wikidata.org/sparql?query=' + urllib.parse.quote(sparql) + '&format=json'
req = urllib.request.Request(url, headers={'User-Agent': 'MegaGameDBBot/1.0 (contact@example.com)'})
try:
    with urllib.request.urlopen(req) as resp:
        data = json.loads(resp.read().decode('utf-8'))
        print("Wikidata sample:")
        for r in data['results']['bindings']:
            print(f"- {r.get('gameLabel', {}).get('value')}: BGG {r.get('bggId', {}).get('value')}, Img: {r.get('image', {}).get('value')}")
except Exception as e:
    print('Wikidata error:', e)
