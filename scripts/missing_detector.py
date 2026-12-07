import os

GIF_FOLDER = "../backend/assets/gifs"

TEST_INPUTS = [
    "hello",
    "how are you",
    "thank you",
    "i need help",
    "good morning",
    "i am hungry",
    "please wait",
    "open file",
    "send email"
]

print("\n🔍 MISSING GIF DETECTOR\n")

def exists(name):
    return os.path.exists(os.path.join(GIF_FOLDER, name))

for sentence in TEST_INPUTS:
    filename = sentence.replace(" ", "_") + ".gif"

    if exists(filename):
        print(f"✅ Sentence OK: {sentence}")
    else:
        print(f"\n❌ Missing sentence: {sentence}")

        # Check word-level fallback
        words = sentence.split()

        for word in words:
            word_file = f"{word}.gif"
            if not exists(word_file):
                print(f"   ↳ ❌ Missing word: {word}")
            else:
                print(f"   ↳ ✔ Found word: {word}")

print("\n🎯 DETECTION COMPLETE\n")