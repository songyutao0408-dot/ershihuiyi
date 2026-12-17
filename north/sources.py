"""Download CC0 maps and verify against Poly Haven's manifest."""

from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import subprocess, json, hashlib, os

os.chdir(Path(__file__).parent)
p = Path("maps")
p.mkdir(exist_ok=True)
sets = {
    "brick": ("red_brick_03", "2k"),
    "wood": ("rough_wood", "2k"),
    "soil": ("dirt_floor", "2k"),
    "chalk": ("grey_plaster_02", "2k"),
    "bark": ("bark_brown_01", "1k"),
    "iron": ("rust_coarse_01", "1k"),
    "clay": ("mud_cracked_dry_03", "1k"),
}


def get(url):
    return subprocess.check_output(["curl", "-fsSL", "--retry", "2", "--max-time", "60", url])


def asset(pair):
    key, (name, res) = pair
    d = json.loads(get("https://api.polyhaven.com/files/" + name))
    out = {}
    for m, channel in [
        ("Diffuse", "color"),
        ("nor_gl", "normal"),
        ("arm", "arm"),
        ("Displacement", "height"),
    ]:
        for size in dict.fromkeys([res, "1k"]):
            try:
                a = d[m][size]["jpg"]
                f = p / (key + "_" + channel + ".jpg")
                if not f.exists() or hashlib.md5(f.read_bytes()).hexdigest() != a["md5"]:
                    b = get(a["url"])
                    assert hashlib.md5(b).hexdigest() == a["md5"]
                    f.write_bytes(b)
                out[f.name] = [a["md5"], a["url"]]
                print(f, size, flush=True)
                break
            except Exception as e:
                print(name, m, e)
    return (name, out)


with ThreadPoolExecutor(5) as ex:
    Path("maps/source.json").write_text(json.dumps(dict(ex.map(asset, sets.items())), indent=2))
