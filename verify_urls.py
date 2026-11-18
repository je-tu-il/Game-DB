import urllib.request
import json

urls_to_test = {
    "catan_philibert_rules_pdf": "https://www.philibertnet.com/fr/product/attachment/819",
    "catan_asmodee_rules_pdf": "https://cdn.1j1s.fr/regles/catan_regles.pdf",
    "catan_official_us_pdf": "https://www.catan.com/sites/default/files/2021-06/catan_base_rules_2020_200707.pdf",
    "catan_box_image": "https://cdn1.philibertnet.com/797512-thickbox_default/catane-3558380126133.jpg",
    "carcassonne_asmodee_rules_pdf": "https://cdn.1j1s.fr/regles/carcassonne_regles.pdf",
    "carcassonne_box_image": "https://cdn2.philibertnet.com/530644-thickbox_default/carcassonne-v3-3558380082729.jpg"
}

results = {}
for name, u in urls_to_test.items():
    try:
        req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
        with urllib.request.urlopen(req, timeout=5) as r:
            results[name] = {"status": r.status, "content_type": r.headers.get('Content-Type'), "size": len(r.read())}
    except Exception as e:
        results[name] = {"error": str(e)}

print(json.dumps(results, indent=2))
