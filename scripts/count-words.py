"""Words on each layer's homepage, as built. Run after `npx next build`:
    python3 scripts/count-words.py            prints the counts
    python3 scripts/count-words.py --write    also writes short-answers/homepage-words.json
Counts what the page itself prints: not the menu, the version button or the
archive banner. A word is anything between spaces that has a letter or digit."""
import html, json, os, re, sys

APP = ".next/server/app"
LAYERS = [("opus-4.5", "Opus 4.5", "Dec 2025"), ("opus-4.6", "Opus 4.6", "Feb 2026"), ("opus-4.7", "Opus 4.7", "Apr 2026"),
          ("opus-4.8", "Opus 4.8", "Jun 2026"), ("fable-5", "Fable 5", "Jun 2026"), ("opus-5", "Opus 5", "Jul 2026"),
          ("fable-5.1", "Fable 5.1", "Sep 2026"), ("opus-5.5", "Opus 5.5", "Sep 2026"), ("fable-5.2", "Fable 5.2", "Nov 2026"),
          ("opus-5.6", "Opus 5.6", "Dec 2026")]
# Once Opus 5.6 is archived its page is under /v/, and the saved counts, which
# its pages print, are not written again. Add later layers to the list above.
ARCHIVED = os.path.exists("src/app/v/opus-5.6")

def count(path, label):
    s = open(path, encoding="utf8").read()
    s = re.sub(r"<(script|style|head|header)\b.*?</\1>", " ", s, flags=re.S)
    s = re.sub(r"<!--.*?-->", "", s, flags=re.S)
    s = re.sub(r"</?(?:a|em|strong|span|i|b|del)\b[^>]*>", "", s)
    s = html.unescape(re.sub(r"<[^>]+>", " ", s))
    s = re.sub(r"Archive: .*?View current site →", " ", s, flags=re.S)
    w = [x for x in s.split() if re.search(r"\w", x)]
    if w[-2:] == label.split():
        w = w[:-2]
    return len(w)

def built(i):
    return f"{APP}/index.html" if i == "opus-5.6" and not ARCHIVED else f"{APP}/v/{i}.html"

out = [{"id": i, "name": n, "when": d, "words": count(built(i), n)} for i, n, d in LAYERS]
for r in out:
    print(r["words"], r["name"])
if "--write" in sys.argv and not ARCHIVED:
    json.dump({"about": __doc__, "layers": out}, open("short-answers/homepage-words.json", "w"), indent=2, ensure_ascii=False)
