import { useState } from "react";
import SpeechToSign from "../components/SpeechToSign";
import SignToVoice from "../components/SignToVoice";

export default function MainUI({ mode }) {
  const [activeMode, setActiveMode] = useState(mode || "voice");

  return (
    <div className="h-screen w-full bg-black text-white flex flex-col relative overflow-hidden">

      {/* 🌌 BACKGROUND */}
      <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full bg-[radial-gradient(circle,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:22px_22px]" />
      </div>

      {/* 🔝 HEADER */}
      <div className="z-10 flex justify-center items-center gap-6 py-5">
        <h1 className="text-2xl font-bold gradient-text">
          SignSpeak AI
        </h1>

        <div className="flex bg-white/10 rounded-full p-1">
          <button
            onClick={() => setActiveMode("voice")}
            className={`px-5 py-1 rounded-full text-sm ${activeMode === "voice" ? "bg-blue-500" : "text-gray-400"
              }`}
          >
            🎤 Voice
          </button>

          <button
            onClick={() => setActiveMode("sign")}
            className={`px-5 py-1 rounded-full text-sm ${activeMode === "sign" ? "bg-purple-500" : "text-gray-400"
              }`}
          >
            🤟 Sign
          </button>
        </div>
      </div>

      {/* 🔥 MAIN CONTENT */}
      <div className="flex-1 flex items-center justify-center">

        {activeMode === "voice" && <SpeechToSign />}
        {activeMode === "sign" && <SignToVoice />}

      </div>

    </div>
  );
}