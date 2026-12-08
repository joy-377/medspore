"""Compare a fresh default build with the versioned static output."""

import argparse
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def main(output):
    output = output.resolve()
    if output == ROOT or not (output / "sitemap.xml").is_file():
        raise SystemExit("Use a separate directory containing a complete default build.")
    generated = {path.relative_to(output) for path in output.rglob("*") if path.is_file()}
    mismatches = sorted(path for path in generated if not (ROOT / path).is_file()
                        or (ROOT / path).read_bytes() != (output / path).read_bytes())
    stale = sorted(path.relative_to(ROOT) for folder in ("solved-mcqs", "sitemaps")
                   for path in (ROOT / folder).rglob("*")
                   if path.is_file() and path.relative_to(ROOT) not in generated)
    if mismatches or stale:
        for label, paths in (("Mismatch", mismatches), ("Stale generated file", stale)):
            for path in paths:
                print(f"{label}: {path}")
        raise SystemExit(1)
    print(f"PASS: {len(generated)} generated files match the checkout byte for byte.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    main(parser.parse_args().output)
