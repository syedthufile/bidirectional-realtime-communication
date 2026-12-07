import os
from PIL import Image, ImageDraw

GIF_FOLDER = "../backend/assets/gifs"

WORDS = [
    "hello", "thank_you", "close",
    "send", "help", "sorry"
]

print("\n🚀 LOCAL GIF GENERATOR\n")

def create_local_gif(word):
    img = Image.new("RGB", (300, 300), color=(0, 0, 0))
    draw = ImageDraw.Draw(img)

    draw.text((50, 130), word, fill=(255, 255, 255))

    path = os.path.join(GIF_FOLDER, f"{word}.gif")
    img.save(path, "GIF")

    print(f"✅ Created: {word}.gif")


for word in WORDS:
    path = os.path.join(GIF_FOLDER, f"{word}.gif")

    if not os.path.exists(path):
        print(f"🔍 Missing → {word}")
        create_local_gif(word)
    else:
        print(f"✔ Exists → {word}")

print("\n🎉 LOCAL GENERATION COMPLETE\n")