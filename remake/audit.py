"""Inventory the scene before glTF packing. Hash only positions and indices, never colours."""

from pathlib import Path
import json, subprocess, sys
from playwright.sync_api import sync_playwright

old = "--baseline" in sys.argv
folder = Path("homestead/build/before/homestead" if old else "homestead")
source, marker, _ = (folder / "source.js").read_text().partition("  prepare(root, true)")
if not marker:
    raise ValueError("Expected the pre-export prepare step in source.js")
source += """
prepare(root,true)
const rows={}
function scan(o,path,visible){
  const hidden=!visible||!o.visible
  if(o.isMesh){
    const g=o.geometry, p=g.attributes.position
    let h=2166136261
    for(const arr of [p.array,g.index?.array||[]]){
      for(let i=0;i<arr.length;i++){
        if(!Number.isFinite(arr[i]))throw Error(path)
        h=Math.imul(h^(arr===p.array?Math.round(arr[i]*1e6):arr[i]),16777619)
      }
    }
    rows[path]=[p.count,h>>>0,o.isInstancedMesh?o.count:1,hidden?0:1,g.userData.maker||o.userData.maker||'',o.userData.workshop||null]
  }
  const ids={}
  o.children.forEach(c=>{
   const name=(c.visible?'':'~')+(c.name||'@')
   const index=ids[name]=(ids[name]||0)+1
   scan(c,path+'/'+name+'['+index+']',!hidden)
  })
}
scan(root,'',true)
return JSON.stringify(rows)
}
"""
script = Path("homestead/build/audit.js").resolve()
script.parent.mkdir(parents=True, exist_ok=True)
subprocess.run(
    [
        str(Path("node_modules/.bin/esbuild").resolve()),
        "--bundle",
        "--loader:.jpg=dataurl",
        "--loader:.png=dataurl",
        "--loader:.webp=dataurl",
        "--outfile=" + str(script),
    ],
    input=source,
    text=True,
    cwd=folder,
    check=True,
)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
    page = b.new_page(offline=True)
    page.add_script_tag(path=script)
    rows = json.loads(page.evaluate("collect(true,false)"))
    b.close()
if old:
    Path("remake/baseline.json").write_text(
        json.dumps(rows, ensure_ascii=False, indent=None, separators=(",", ":")).replace(',"/', ',\n"/')
    )
else:
    base = json.loads(Path("remake/baseline.json").read_text())
    changes = {}
    for key, row in rows.items():
        prev = base.get(key)
        status = (
            "hidden" if not row[3] else "new" if not prev else "same" if row[:2] == prev[:2] else "changed"
        )
        changes[key] = [status, *row]
    for key, row in base.items():
        if key not in rows and row[3]:
            changes[key] = ["retired", *row]
    Path("remake/ledger.json").write_text(
        json.dumps(changes, ensure_ascii=False, indent=None, separators=(",", ":")).replace(',"/', ',\n"/')
    )
    from collections import Counter

    print(Counter(v[0] for v in changes.values()))
    print(
        "same:",
        Counter(k.split("/")[-1].split("[")[0] for k, v in changes.items() if v[0] == "same").most_common(
            80
        ),
    )
print(len(rows))
