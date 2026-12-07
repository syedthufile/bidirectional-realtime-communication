import os

GIF_FOLDER = "../backend/assets/gifs"

print("\n🔍 DATASET ANALYSIS STARTED\n")

if not os.path.exists(GIF_FOLDER):
    print("❌ GIF folder not found")
    exit()

files = os.listdir(GIF_FOLDER)

# Filter only gifs
gifs = [f for f in files if f.endswith(".gif")]

print(f"📊 Total GIF files: {len(gifs)}\n")

# 🔥 Duplicate check
seen = set()
duplicates = set()

for f in gifs:
    name = f.lower()
    if name in seen:
        duplicates.add(name)
    seen.add(name)

if duplicates:
    print("⚠️ Duplicate files:")
    for d in duplicates:
        print(" -", d)
else:
    print("✅ No duplicates found")

# 🔥 Naming issues
print("\n🔍 Checking naming rules...")

for f in gifs:
    if " " in f:
        print("❌ Space found:", f)

    if f.lower() != f:
        print("❌ Not lowercase:", f)

    if not f.endswith(".gif"):
        print("❌ Not a GIF:", f)

# 🔥 Check fallback
fallback = "sorry.gif"
if fallback not in gifs:
    print(f"\n❌ Missing fallback file: {fallback}")
else:
    print("\n✅ Fallback file exists")

print("\n🎉 DATASET CHECK COMPLETE\n")