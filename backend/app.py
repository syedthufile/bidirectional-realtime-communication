from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
import numpy as np
import cv2
import traceback
from gtts import gTTS

from services.text_processor import map_text_to_gifs
from services.gesture_service import predict_gesture

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
GIF_FOLDER = os.path.join(BASE_DIR, "assets", "gifs")
AUDIO_FOLDER = os.path.join(BASE_DIR, "temp_audio")

os.makedirs(GIF_FOLDER, exist_ok=True)
os.makedirs(AUDIO_FOLDER, exist_ok=True)


def success(data):
    return jsonify(data)


def error(message, code=400):
    return jsonify({"error": message}), code


def log(msg):
    print(f"[LOG] {msg}")


# 🔥 FIX: Always use localhost for laptop
BASE_URL = "http://localhost:5000"


@app.route("/")
def home():
    return jsonify({"message": "Backend running 🚀"})


@app.route("/gifs/<path:filename>")
def serve_gif(filename):
    return send_from_directory(GIF_FOLDER, filename)


@app.route("/text-to-sign", methods=["POST"])
def text_to_sign():
    try:
        data = request.get_json()

        text = (data.get("text") or "").strip()
        if not text:
            return error("Empty input")

        log(f"Text input: {text}")

        gifs = map_text_to_gifs(text)

        # 🔥 FIX: use BASE_URL instead of IP
        gif_urls = [
            f"{BASE_URL}{gif}" if gif.startswith("/") else gif
            for gif in gifs
        ]

        return success({
            "gifs": gif_urls
        })

    except Exception as e:
        print(traceback.format_exc())
        return error(str(e), 500)


@app.route("/gesture-to-text", methods=["POST"])
def gesture_to_text():
    try:
        if "image" not in request.files:
            return error("No image uploaded")

        file = request.files["image"]

        file_bytes = np.frombuffer(file.read(), np.uint8)
        image = cv2.imdecode(file_bytes, cv2.IMREAD_COLOR)

        if image is None:
            return error("Invalid image")

        result = predict_gesture(image)

        log(f"Gesture detected: {result}")

        return success(result)

    except Exception as e:
        print(traceback.format_exc())
        return error(str(e), 500)


@app.route("/sign-to-voice", methods=["POST"])
def sign_to_voice():
    try:
        data = request.get_json()

        text = (data.get("text") or "").strip()
        if not text:
            return error("Empty text")

        file_path = os.path.join(AUDIO_FOLDER, "output.mp3")

        tts = gTTS(text=text, lang="en")
        tts.save(file_path)

        return success({
            "audio": f"{BASE_URL}/audio/output.mp3"
        })

    except Exception as e:
        print(traceback.format_exc())
        return error(str(e), 500)


@app.route("/audio/<filename>")
def serve_audio(filename):
    return send_from_directory(AUDIO_FOLDER, filename)


if __name__ == "__main__":
    print("\n🚀 Backend Started (Laptop Mode)\n")
    print("🌐 http://localhost:5000\n")

    app.run(host="0.0.0.0", port=5000, debug=True)