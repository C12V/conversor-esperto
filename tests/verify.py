import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

REQUIRED_FILES = [
    "index.html",
    "vercel.json",
    "css/conversor.css",
    "js/units.js",
    "js/nl-parser.js",
    "js/sizes.js",
    "js/app.js",
    "README.md",
    "LICENSE",
    ".gitignore",
]

FORBIDDEN_PATTERNS = [
    r"<script(?![^>]*\bsrc=)[^>]*>",
    r"\bon[a-z]+\s*=",
    r"http://",
    r"\beval\s*\(",
    r"new\s+Function\s*\(",
    r"document\.write\s*\(",
    r"javascript:",
    r"\.innerHTML\b",
    r"\.outerHTML\b",
    r"\.insertAdjacentHTML\b",
]


def main() -> int:
    checks = []

    def check(name: str, ok: bool, detail: str = "") -> None:
        checks.append((name, ok, detail))
        status = "OK" if ok else "FALHA"
        print(f"[{status}] {name}" + (f" - {detail}" if detail else ""))

    for rel in REQUIRED_FILES:
        check(f"arquivo:{rel}", (ROOT / rel).is_file())

    vercel_data = json.loads((ROOT / "vercel.json").read_text(encoding="utf-8"))
    headers = vercel_data["headers"][0]["headers"]
    header_keys = {h["key"] for h in headers}
    check("vercel:csp", "Content-Security-Policy" in header_keys)
    check("vercel:hsts", "Strict-Transport-Security" in header_keys)
    check("vercel:nosniff", "X-Content-Type-Options" in header_keys)
    check("vercel:frame", "X-Frame-Options" in header_keys)

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "css/conversor.css").read_text(encoding="utf-8")
    units_js = (ROOT / "js/units.js").read_text(encoding="utf-8")
    parser_js = (ROOT / "js/nl-parser.js").read_text(encoding="utf-8")
    sizes_js = (ROOT / "js/sizes.js").read_text(encoding="utf-8")
    app_js = (ROOT / "js/app.js").read_text(encoding="utf-8")
    code_bundle = "\n".join([html, css, units_js, parser_js, sizes_js, app_js])

    for pat in FORBIDDEN_PATTERNS:
        target = html if pat in (FORBIDDEN_PATTERNS[0], FORBIDDEN_PATTERNS[1]) else code_bundle
        found = re.search(pat, target, re.IGNORECASE)
        check(f"seguranca:{pat}", found is None)

    ing_count = len(re.findall(r"gPerMl\s*:", units_js))
    check("units:ingredientes>=15", ing_count >= 15, f"{ing_count} encontrados")
    check("parser:parseAndConvert", "function parseAndConvert" in parser_js)

    failed = [c for c in checks if not c[1]]
    print(f"\nResumo: {len(checks) - len(failed)}/{len(checks)} verificacoes aprovadas.")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
