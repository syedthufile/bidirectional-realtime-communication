import cv2
import numpy as np

def preprocess_image(image):
    """
    Basic preprocessing for stability
    """
    try:
        # Convert to grayscale
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

        # Normalize brightness (helps with lighting conditions)
        normalized = cv2.equalizeHist(gray)

        # Resize for consistency
        resized = cv2.resize(normalized, (100, 100))

        return resized

    except Exception as e:
        print("Preprocess error:", e)
        return None


def predict_gesture(image):
    """
    🔥 TEMP GESTURE PREDICTION (NO MEDIAPIPE)

    This function simulates gesture recognition.
    Replace later with real AI model.
    """

    processed = preprocess_image(image)

    if processed is None:
        return {"label": "error"}

    # 🔥 Simple logic based on brightness
    avg_intensity = np.mean(processed)

    if avg_intensity > 150:
        return {"label": "hello"}
    elif avg_intensity > 100:
        return {"label": "yes"}
    else:
        return {"label": "help"}