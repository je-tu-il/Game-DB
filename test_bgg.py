import urllib.request
import xml.etree.ElementTree as ET
import json

def fetch_bgg_game(game_id):
    url = f"https://boardgamegeek.com/xmlapi2/thing?id={game_id}&versions=1&stats=1"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as resp:
        xml_data = resp.read()
    
    root = ET.fromstring(xml_data)
    item = root.find("item")
    if item is None:
        return None
    
    # Primary name
    primary_name = ""
    for name_elem in item.findall("name"):
        if name_elem.attrib.get("type") == "primary":
            primary_name = name_elem.attrib.get("value")
            break
    
    image = item.findtext("image")
    thumb = item.findtext("thumbnail")
    
    # Versions (Editions)
    versions_list = []
    versions_elem = item.find("versions")
    if versions_elem is not None:
        for v in versions_elem.findall("item"):
            v_id = v.attrib.get("id")
            v_name = ""
            for vn in v.findall("name"):
                v_name = vn.attrib.get("value")
                break
            year = v.find("yearpublished").attrib.get("value") if v.find("yearpublished") is not None else ""
            img = v.findtext("image")
            thumb = v.findtext("thumbnail")
            
            # Dimensions
            length = v.find("length").attrib.get("value") if v.find("length") is not None else ""
            width = v.find("width").attrib.get("value") if v.find("width") is not None else ""
            depth = v.find("depth").attrib.get("value") if v.find("depth") is not None else ""
            weight = v.find("weight").attrib.get("value") if v.find("weight") is not None else ""
            
            # Links (publisher, language, etc.)
            langs = [l.attrib.get("value") for l in v.findall("link[@type='language']")]
            publishers = [l.attrib.get("value") for l in v.findall("link[@type='boardgamepublisher']")]
            
            versions_list.append({
                "version_id": v_id,
                "name": v_name,
                "year": year,
                "languages": langs,
                "publishers": publishers,
                "dimensions": {
                    "length_inches": length,
                    "width_inches": width,
                    "depth_inches": depth,
                    "weight_lbs": weight
                },
                "image": img,
                "thumbnail": thumb
            })
            
    return {
        "id": game_id,
        "name": primary_name,
        "box_image": image,
        "total_editions": len(versions_list),
        "editions_sample": versions_list[:5]
    }

if __name__ == "__main__":
    # Test with Catan (id 13) and Carcassonne (id 822)
    catan_data = fetch_bgg_game(13)
    print(json.dumps(catan_data, indent=2, ensure_ascii=False))
