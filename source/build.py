"""Build the single-file tutor: ../index.html

Inlines the data scripts (questions, lessons, per-question lessons, diagram walkthroughs,
drills/glossary/guide) and every image in diagrams/ and pages/ (as base64 data URIs)
into app.html, so the result works offline and can be shared as one file.

Usage (from anywhere):  python -I build.py
"""
import base64, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(HERE), "index.html")
SCRIPTS = ["questions.js", "lessons.js", "qlessons.js", "walk.js", "extras.js"]


def read(name):
    with open(os.path.join(HERE, name), encoding="utf-8") as f:
        return f.read()


def data_uri(path):
    with open(path, "rb") as f:
        return "data:image/jpeg;base64," + base64.b64encode(f.read()).decode("ascii")


def main():
    html = read("app.html")

    for name in SCRIPTS:
        data = read(name)
        if "</script" in data.lower():
            sys.exit(name + " must not contain </script>")
        tag = '<script src="' + name + '"></script>'
        if html.count(tag) != 1:
            sys.exit("app.html placeholder for " + name + " not found exactly once")
        html = html.replace(tag, "<script>\n" + data + "\n</script>")

    images = {}
    for folder in ("diagrams", "pages"):
        d = os.path.join(HERE, folder)
        for fn in sorted(os.listdir(d)):
            if fn.lower().endswith(".jpg"):
                images[os.path.splitext(fn)[0]] = data_uri(os.path.join(d, fn))

    tag_img = "<script>var IMG = {};</script>"
    if html.count(tag_img) != 1:
        sys.exit("app.html image placeholder not found exactly once")
    html = html.replace(tag_img, "<script>var IMG = " + json.dumps(images) + ";</script>")

    with open(OUT, "w", encoding="utf-8", newline="\n") as f:
        f.write(html)
    print("wrote", OUT, f"{os.path.getsize(OUT) / 1e6:.1f} MB,", len(images), "images")


if __name__ == "__main__":
    main()
