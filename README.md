# SignSpeak AI

SignSpeak AI is a local web application for two-way communication between speech and sign gestures. It combines a React interface with a Python API and a browser-based camera/vocabulary experience.

## Features

- Convert typed or spoken phrases into sign-language GIFs.
- Recognize gestures from the camera and build a text sequence.
- Synthesize speech for a sign sequence.
- Browse the built-in sign vocabulary by category.

## Technology stack

- Frontend: React 18, Vite, Tailwind CSS, and Framer Motion.
- Backend: Python, FastAPI, OpenCV, NumPy, MediaPipe, and gTTS.

## Installation

On Windows, run `setup.bat` from the project root. It creates a Python virtual environment, installs the backend requirements, and installs the frontend packages.

## Run locally

Run `run.bat` from the project root. It starts the backend and frontend in separate command windows.

- Frontend: http://localhost:5173
- Backend: http://localhost:8000

On the first backend start, the gesture service downloads its MediaPipe hand-landmarker model if it is not already present.

## Usage

1. Open the frontend and choose **Voice → Sign** to type a phrase or use speech input.
2. Choose **Sign → Voice** to select signs from the vocabulary or initialize the camera for gesture recognition.
3. Build a sequence and synthesize speech. Camera and microphone features require browser permission; synthesized audio may require an internet connection.

## Project architecture

- `frontend/src/pages/` contains the home page and communication workspace.
- `frontend/src/components/` contains the speech-to-sign and sign-to-voice UI.
- `frontend/public/signspeak_expanded.html` provides the camera-based gesture and vocabulary interface.
- `backend/app.py` exposes the FastAPI endpoints; `backend/services/` contains gesture, text-to-GIF, and text-to-speech processing.
- `backend/assets/gifs/` contains the sign GIF vocabulary.

## Application screenshots

### Homepage

The landing page presents the two communication modes.

![SignSpeak AI homepage](screenshots/homepage.png)

### Speech to sign

The speech-to-sign workspace accepts typed or spoken input.

![Speech-to-sign workspace](screenshots/speech-to-sign.png)

### Sign to voice

The sign-to-voice workspace includes the vocabulary, sequence builder, and optional camera initialization.

![Sign-to-voice workspace](screenshots/sign-to-voice.png)

### Mobile view

The landing page at a narrow mobile viewport.

![SignSpeak AI mobile view](screenshots/mobile-view.png)

## Deployment

The repository includes local development scripts, not a production deployment configuration. Review the frontend and backend API settings before deploying them to production.
