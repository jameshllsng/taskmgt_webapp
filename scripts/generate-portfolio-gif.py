from pathlib import Path
from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "docs" / "assets"

frame_files = [
    "01-login-screen.png",
    "02-dashboard-empty.png",
    "03-dashboard-with-task.png",
    "04-filter-completed.png",
    "05-flow-final.png",
]

frames = []
for name in frame_files:
    img = Image.open(ASSETS / name).convert("P", palette=Image.ADAPTIVE)
    frames.append(img)

if not frames:
    raise RuntimeError("No frames found")

output_path = ASSETS / "taskmgt-flow.gif"
durations = [1000, 1200, 1400, 1200, 1200]

frames[0].save(
    output_path,
    save_all=True,
    append_images=frames[1:],
    duration=durations,
    loop=0,
    optimize=True,
)

print(f"GIF generated at: {output_path}")
