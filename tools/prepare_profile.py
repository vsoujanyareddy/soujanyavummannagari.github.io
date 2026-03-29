"""Extract base64 hero image from profile_website.html and write slim index.html."""
import base64
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(r"c:\Users\vsouj\OneDrive\Documents\EB1A-Souji\profile_website.html")
ASSETS = ROOT / "assets"
OUT = ROOT / "index.html"


def main() -> None:
    ASSETS.mkdir(parents=True, exist_ok=True)
    text = SRC.read_text(encoding="utf-8")
    m = re.search(
        r'(<img class="hero-photo" src=")data:image/jpeg;base64,([^"]+)(")',
        text,
    )
    if not m:
        raise SystemExit("Could not find hero photo base64 in source HTML")
    b64 = m.group(2)
    img_path = ASSETS / "hero-photo.jpg"
    img_path.write_bytes(base64.b64decode(b64))
    replacement = f'{m.group(1)}assets/hero-photo.jpg{m.group(3)}'
    new_text = text[: m.start()] + replacement + text[m.end() :]
    OUT.write_text(new_text, encoding="utf-8")
    print(f"Wrote {img_path} ({img_path.stat().st_size} bytes)")
    print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
