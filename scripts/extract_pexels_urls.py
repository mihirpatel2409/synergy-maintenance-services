import json
import re
import time
import urllib.request

pages = [
    ("6196261", "https://www.pexels.com/video/man-wiping-glass-window-6196261/"),
    ("11510965", "https://www.pexels.com/video/workers-cleaning-glass-panels-11510965/"),
    ("6151285", "https://www.pexels.com/video/a-nurse-sanitizing-a-bed-6151285/"),
    ("35131167", "https://www.pexels.com/video/high-rise-window-cleaner-at-work-35131167/"),
    ("29830196", "https://www.pexels.com/video/professional-window-cleaning-action-shot-29830196/"),
    ("29476413", "https://www.pexels.com/video/window-cleaning-in-action-with-soap-suds-29476413/"),
    ("4145166", "https://www.pexels.com/video/medical-spray-one-person-virus-4145166/"),
]

UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/120.0.0.0 Safari/537.36"
)


def pick_best(urls: list[str]) -> str | None:
    for key in ("hd_1280_720", "hd_720_1280", "hd_1920_1080", "hd_1080_1920"):
        hits = [u for u in urls if key in u]
        if hits:
            return hits[0]
    return urls[0] if urls else None


def extract(vid: str, body: str) -> list[str]:
    pat = re.compile(
        rf"https://videos\.pexels\.com/video-files/{re.escape(vid)}/[^\s\"'<>]+\.mp4"
    )
    urls = sorted(set(pat.findall(body)))
    if urls:
        return urls
    pat2 = re.compile(
        rf"videos\.pexels\.com/video-files/{re.escape(vid)}/[^\s\"'<>]+\.mp4"
    )
    return sorted(set("https://" + m for m in pat2.findall(body)))


def main() -> None:
    out = []
    for vid, url in pages:
        req = urllib.request.Request(
            url,
            headers={
                "User-Agent": UA,
                "Accept": "text/html,application/xhtml+xml",
                "Accept-Language": "en-US,en;q=0.9",
                "Cache-Control": "no-cache",
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=45) as r:
                body = r.read().decode("utf-8", "replace")
        except Exception as e:
            out.append(
                {"id": vid, "title": None, "urls": [], "pick": None, "error": str(e)}
            )
            print("ERR", vid, e, flush=True)
            time.sleep(2)
            continue

        title_m = re.search(r"<title>([^<]+)</title>", body, re.I)
        title = title_m.group(1).strip() if title_m else None
        if title:
            title = re.split(r"\s*[|\-]\s*", title)[0].strip()

        urls = extract(vid, body)
        pick = pick_best(urls)
        item = {"id": vid, "title": title, "urls": urls, "pick": pick}
        out.append(item)
        print(
            "OK",
            vid,
            "n=",
            len(urls),
            "pick=",
            pick,
            "title=",
            title,
            flush=True,
        )
        time.sleep(2)

    print(json.dumps(out, indent=2))


if __name__ == "__main__":
    main()
