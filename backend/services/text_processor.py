import os
import re
from config import GIF_FOLDER

# 🔥 BASE URL
BASE_URL = "http://localhost:5000"

# 🔥 Ignore common words
STOPWORDS = {
    "i", "am", "is", "are", "the", "a", "an",
    "to", "for", "of", "in", "on", "at"
}

# 🔥 Common phrases (HIGH PRIORITY)
COMMON_PHRASES = [
    "thank_you",
    "how_are_you",
    "good_morning",
    "good_afternoon",
    "good_evening"
]

# 🔥 Fallback
FALLBACK = "sorry.gif"


# 🔥 Normalize text
def normalize(text):
    text = text.lower().strip()
    text = re.sub(r"[^\w\s]", "", text)
    text = re.sub(r"\s+", " ", text)
    return text


# 🔥 Check file exists
def exists(file):
    return os.path.exists(os.path.join(GIF_FOLDER, file))


# 🔥 MAIN FUNCTION
def map_text_to_gifs(text):
    text = normalize(text)
    print("🔍 Input:", text)

    # 🔥 1. FULL PHRASE MATCH (highest priority)
    joined = text.replace(" ", "_") + ".gif"

    if exists(joined):
        print("✅ Full sentence:", joined)
        return [f"{BASE_URL}/gifs/{joined}"]

    # 🔥 2. COMMON PHRASE MATCH
    joined_simple = text.replace(" ", "_")

    if joined_simple in COMMON_PHRASES and exists(joined_simple + ".gif"):
        print("✅ Common phrase:", joined_simple)
        return [f"{BASE_URL}/gifs/{joined_simple}.gif"]

    # 🔥 3. WORD PROCESSING
    words = text.split()
    gifs = []
    i = 0

    while i < len(words):

        # 🔥 3-WORD PHRASE
        if i + 2 < len(words):
            phrase = "_".join(words[i:i+3]) + ".gif"
            if exists(phrase):
                gifs.append(f"/gifs/{phrase}")
                print("✅ 3-word:", phrase)
                i += 3
                continue

        # 🔥 2-WORD PHRASE (IMPORTANT)
        if i + 1 < len(words):
            phrase = "_".join(words[i:i+2]) + ".gif"
            if exists(phrase):
                gifs.append(f"/gifs/{phrase}")
                print("✅ 2-word:", phrase)
                i += 2
                continue

        # 🔥 SINGLE WORD
        word = words[i]

        if word not in STOPWORDS:
            file = f"{word}.gif"

            if exists(file):
                gifs.append(f"/gifs/{file}")
                print("✅ Word:", file)

        i += 1

    # 🔥 4. APPLY FALLBACK SAFETY
    gif_urls = []

    for gif in gifs:
        file_name = os.path.basename(gif)
        full_path = os.path.join(GIF_FOLDER, file_name)

        if os.path.exists(full_path):
            gif_urls.append(f"{BASE_URL}{gif}")
        else:
            gif_urls.append(f"{BASE_URL}/gifs/{FALLBACK}")

    # 🔥 5. FINAL FALLBACK
    if not gif_urls:
        print("⚠️ Using fallback:", FALLBACK)
        return [f"{BASE_URL}/gifs/{FALLBACK}"]

    return gif_urls