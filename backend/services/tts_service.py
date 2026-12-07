import os
import uuid
from gtts import gTTS

# 📂 Audio folder
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
AUDIO_FOLDER = os.path.join(BASE_DIR, "temp_audio")
os.makedirs(AUDIO_FOLDER, exist_ok=True)

# 🔥 CONFIG (switch based)
USE_LOCAL = True

BASE_URL = "http://localhost:5000" if USE_LOCAL else "http://10.204.209.184:5000"


def generate_audio(text):
    try:
        if not text.strip():
            return None

        # 🔥 unique file
        filename = f"{uuid.uuid4().hex}.mp3"
        path = os.path.join(AUDIO_FOLDER, filename)

        # 🔊 generate audio
        tts = gTTS(text=text, lang="en")
        tts.save(path)

        # 🔥 return FULL URL (important)
        return f"{BASE_URL}/audio/{filename}"

    except Exception as e:
        print("❌ TTS ERROR:", str(e))
        return None