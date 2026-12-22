"""Virüs Lab - zararsız virüs simülasyonu ve eğitim programı.

Muhammet Emir Erikci tarafından üretilen bu program yalnızca görsel
animasyonlar gösterir. Hiçbir dosyaya, sisteme, ağa veya kayıt defterine
dokunmaz; hiçbir veri toplamaz ve hiçbir dış bağlantı açmaz.
"""

import os
import sys
from pathlib import Path

import webview

APP_TITLE = "Virüs Lab"
WINDOW_WIDTH = 1280
WINDOW_HEIGHT = 860
MIN_SIZE = (1000, 700)


def resource_path(*parts: str) -> str:
    """Return the absolute path of a bundled resource (works in EXE and source)."""
    base = getattr(sys, "_MEIPASS", os.path.dirname(os.path.abspath(__file__)))
    return os.path.join(base, *parts)


def main() -> None:
    index_file = Path(resource_path("ui", "index.html")).resolve()
    webview.create_window(
        APP_TITLE,
        url=index_file.as_uri(),
        width=WINDOW_WIDTH,
        height=WINDOW_HEIGHT,
        min_size=MIN_SIZE,
        background_color="#060a16",
        text_select=False,
    )
    webview.start(debug=False)


if __name__ == "__main__":
    main()
