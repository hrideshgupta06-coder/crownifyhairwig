"""
Pre-deploy checks for the Crownify website.
Fails the pipeline (exit code 1) if something would break the live site.

Checks:
  1. index.html exists and is not empty
  2. Every local image/icon referenced in index.html exists in the repo
  3. Phone number and email are the expected ones (no old number left behind)
  4. Basic HTML sanity: <html>, <head>, <body> open and close
  5. No leftover git merge-conflict markers (<<<<<<< / ======= / >>>>>>>)
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX = os.path.join(ROOT, "index.html")

EXPECTED_PHONE = "8905013579"
OLD_PHONES = ["9785588531", "97855 88531", "9805013579", "98050 13579"]
EXPECTED_EMAIL = "crownifyhairwig@gmail.com"

errors = []


def fail(msg):
    errors.append(msg)
    print(f"  ✗ {msg}")


def ok(msg):
    print(f"  ✓ {msg}")


print("Crownify pre-deploy checks")
print("-" * 40)

# 1. index.html present
if not os.path.isfile(INDEX) or os.path.getsize(INDEX) < 1000:
    print("  ✗ index.html is missing or nearly empty")
    sys.exit(1)
html = open(INDEX, encoding="utf-8").read()
ok(f"index.html found ({len(html):,} bytes)")

# 1b. Leftover merge-conflict markers (would show as junk text on the live page)
conflicts = [i + 1 for i, line in enumerate(html.splitlines())
             if re.match(r"^(<{7}( |$)|={7}$|>{7}( |$))", line)]
if conflicts:
    fail(f"merge-conflict markers found on lines: {conflicts[:10]}{' ...' if len(conflicts) > 10 else ''}")
else:
    ok("no merge-conflict markers")

# 2. Local file references (src / href) must exist
refs = set(re.findall(r'(?:src|href)="((?:images|icons)/[^"#?]+)"', html))
refs |= set(re.findall(r"openLightbox\('((?:images)/[^']+)'", html))
missing = [r for r in sorted(refs) if not os.path.isfile(os.path.join(ROOT, r))]
if missing:
    for m in missing:
        fail(f"missing file referenced in index.html: {m}")
else:
    ok(f"all {len(refs)} referenced image files exist")

# 3. Contact details
if EXPECTED_PHONE in html:
    ok(f"phone {EXPECTED_PHONE} present")
else:
    fail(f"phone {EXPECTED_PHONE} not found")
for old in OLD_PHONES:
    if old in html:
        fail(f"old phone number still in page: {old}")
if EXPECTED_EMAIL in html:
    ok(f"email {EXPECTED_EMAIL} present")
else:
    fail(f"email {EXPECTED_EMAIL} not found")

# 4. Basic structure
for tag in ("html", "head", "body"):
    if not re.search(rf"<{tag}[\s>]", html) or f"</{tag}>" not in html:
        fail(f"<{tag}> not opened/closed properly")
if not errors:
    ok("basic HTML structure looks fine")

print("-" * 40)
if errors:
    print(f"FAILED: {len(errors)} problem(s). Deploy stopped — live site not touched.")
    sys.exit(1)
print("All checks passed.")
