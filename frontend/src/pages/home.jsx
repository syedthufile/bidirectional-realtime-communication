import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const navigate = useNavigate();
  const recognitionRef = useRef(null);
  const speakingRef = useRef(false);
  const [started, setStarted] = useState(false); // 🔥 IMPORTANT

  useEffect(() => {
    if (!started) return; // 🔥 don't auto run

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.warn("Speech not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-US";

    recognitionRef.current = recognition;

    // 🔊 SAFE SPEAK
    const speak = (msg) => {
      if (speakingRef.current) return;

      speakingRef.current = true;
      window.speechSynthesis.cancel();

      const speech = new SpeechSynthesisUtterance(msg);
      speech.lang = "en-US";

      speech.onend = () => {
        speakingRef.current = false;

        setTimeout(() => {
          try {
            recognition.start();
          } catch {}
        }, 500);
      };

      recognition.stop();
      window.speechSynthesis.speak(speech);
    };

    const startListening = () => {
      try {
        recognition.start();
      } catch {}
    };

    // 🔊 guide user AFTER click
    speak("Say voice for speech to sign or say sign for sign to speech");

    startListening();

    recognition.onresult = (event) => {
      const speech =
        event.results[event.results.length - 1][0].transcript.toLowerCase();

      console.log("Heard:", speech);

      if (speech.includes("voice")) {
        recognition.stop();
        navigate("/voice");
      }

      if (speech.includes("sign")) {
        recognition.stop();
        navigate("/sign");
      }
    };

    recognition.onend = () => {
      if (!speakingRef.current) {
        startListening();
      }
    };

    recognition.onerror = () => {
      recognition.stop();
    };

    return () => {
      recognition.stop();
    };
  }, [started, navigate]);

  return (
    <div className="h-screen w-full bg-black text-white flex items-center justify-center overflow-hidden relative">

      {/* BACKGROUND */}
      <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full bg-[radial-gradient(circle,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:22px_22px]" />
      </div>

      {/* GLOW */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
        className="absolute w-[700px] h-[700px] bg-blue-500/10 blur-[160px] top-[-200px] left-[-200px]"
      />

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 70, ease: "linear" }}
        className="absolute w-[700px] h-[700px] bg-purple-500/10 blur-[160px] bottom-[-200px] right-[-200px]"
      />

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-10 shadow-[0_0_80px_rgba(0,0,0,0.8)] text-center"
      >

        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Bidirectional Communication
        </h1>

        <p className="text-gray-400 mb-4 text-sm">
          Bridging communication between hearing and visually impaired individuals
        </p>

        <p className="text-blue-400 text-xs mb-6">
          🎤 Click mic to enable voice control
        </p>

        <div className="flex flex-col gap-6">

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/voice")}
            className="px-10 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500"
          >
            🎤 Voice → Sign
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/sign")}
            className="px-10 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500"
          >
            🤟 Sign → Voice
          </motion.button>

          {/* 🔥 SAFE START BUTTON */}
          <button
            onClick={() => setStarted(true)}
            className="mt-2 text-sm text-green-400 underline"
          >
            Enable Voice Control
          </button>

        </div>

      </motion.div>

    </div>
  );
}