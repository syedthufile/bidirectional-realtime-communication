import { motion } from "framer-motion";
import SpeechToSign from "../components/SpeechToSign";

export default function VoiceToSign() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col">

      {/* 🌌 BACKGROUND GRID */}
      <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full bg-[radial-gradient(circle,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:22px_22px]" />
      </div>

      {/* 🔥 GLOW EFFECTS */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
        className="absolute w-[600px] h-[600px] bg-blue-500/10 blur-[150px] -top-40 -left-40"
      />

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 70, ease: "linear" }}
        className="absolute w-[600px] h-[600px] bg-purple-500/10 blur-[150px] -bottom-40 -right-40"
      />

      {/* 🔝 HEADER */}
      <div className="relative z-10 px-6 py-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold gradient-text">
          SignSpeak AI
        </h1>

        <span className="text-xs text-gray-400">
          Voice → Sign Mode
        </span>
      </div>

      {/* 🧠 MAIN CONTENT */}
      <div className="flex-1 flex items-center justify-center px-4">

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-xl p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl"
        >

          {/* 🔥 TITLE */}
          <div className="mb-6 text-center">
            <h2 className="text-xl font-semibold mb-1">
              Speak → Sign
            </h2>
            <p className="text-sm text-gray-400">
              Real-time speech to sign translation
            </p>
          </div>

          {/* 🔥 CORE COMPONENT */}
          <SpeechToSign />

        </motion.div>

      </div>

      {/* 🔻 FOOTER */}
      <div className="text-center text-xs text-gray-500 pb-4">
        AI-powered accessibility system
      </div>

    </div>
  );
}