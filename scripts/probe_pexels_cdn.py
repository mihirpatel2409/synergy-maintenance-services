import json
import re
import subprocess
import tempfile
from pathlib import Path

PAGES = [
    ("6196261", "Man Wiping Glass Window", "man-wiping-glass-window"),
    ("11510965", "Workers Cleaning Glass Panels", "workers-cleaning-glass-panels"),
    ("6151285", "A Nurse Sanitizing a Bed", "a-nurse-sanitizing-a-bed"),
    ("35131167", "High Rise Window Cleaner at Work", "high-rise-window-cleaner-at-work"),
    ("29830196", "Professional Window Cleaning Action Shot", "professional-window-cleaning-action-shot"),
    ("29476413", "Window Cleaning in Action with Soap Suds", "window-cleaning-in-action-with-soap-suds"),
    ("4145166", "Medical Spray One Person Virus", "medical-spray-one-person-virus"),
]

QUALITIES = [
    "hd_1280_720",
    "hd_1920_1080",
    "hd_720_1280",
    "hd_1080_1920",
    "hd_1366_720",
    "hd_2048_1080",
    "sd_640_360",
    "sd_960_540",
    "sd_426_240",
    "sd_360_640",
    "sd_540_960",
    "sd_240_426",
    "uhd_2560_1440",
    "uhd_3840_2160",
    "uhd_1440_2560",
    "uhd_2160_3840",
]
FPS = ["24fps", "25fps", "30fps", "50fps", "60fps"]


def probe(url: str) -> int:
    tmp = tempfile.NamedTemporaryFile(delete=False)
    tmp.close()
    try:
        out = subprocess.check_output(
            [
                "curl.exe",
                "-sL",
                "-A",
                "Mozilla/5.0",
                "-H",
                "Referer: https://www.pexels.com/",
                "-H",
                "Range: bytes=0-1",
                "-o",
                tmp.name,
                "-w",
                "%{http_code}",
                url,
            ],
            text=True,
        )
        return int(out.strip() or "0")
    except Exception:
        return 0
    finally:
        Path(tmp.name).unlink(missing_ok=True)


def pick_best(urls: list[str]) -> str | None:
    for key in ("hd_1280_720", "hd_720_1280", "hd_1920_1080", "hd_1080_1920", "hd_1366_720"):
        hits = [u for u in urls if key in u]
        if hits:
            return hits[0]
    return urls[0] if urls else None


def from_cached_html(vid: str) -> list[str]:
    candidates = [
        Path(tempfile.gettempdir()) / "pexels1.html",
        Path(tempfile.gettempdir()) / f"pexels_{vid}.html",
    ]
    urls: list[str] = []
    for p in candidates:
        if not p.exists():
            continue
        body = p.read_text(encoding="utf-8", errors="replace")
        pat = re.compile(
            rf"https://videos\.pexels\.com/video-files/{re.escape(vid)}/[^\s\"'<>]+\.mp4"
        )
        urls.extend(pat.findall(body))
        if not urls:
            pat2 = re.compile(
                rf"videos\.pexels\.com/video-files/{re.escape(vid)}/[^\s\"'<>]+\.mp4"
            )
            urls.extend("https://" + m for m in pat2.findall(body))
    return sorted(set(urls))


def main() -> None:
    results = []
    for vid, title, _slug in PAGES:
        print(f"== {vid}", flush=True)
        urls = from_cached_html(vid)
        if urls:
            print(f"  cached html: {len(urls)}", flush=True)
        else:
            found = []
            for q in QUALITIES:
                for f in FPS:
                    name = f"{vid}-{q}_{f}.mp4"
                    url = f"https://videos.pexels.com/video-files/{vid}/{name}"
                    code = probe(url)
                    if code in (200, 206):
                        found.append(url)
                        print(f"  HIT {code} {name}", flush=True)
            urls = sorted(set(found))
        results.append(
            {
                "id": vid,
                "title": title,
                "urls": urls,
                "pick": pick_best(urls),
            }
        )
    print(json.dumps(results, indent=2))


if __name__ == "__main__":
    main()
