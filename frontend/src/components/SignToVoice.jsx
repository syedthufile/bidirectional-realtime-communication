import React from "react";
import { signToVoice } from "../services/api";

function SignToVoice({ text }) {
  const speak = async () => {
    if (!text) return;

    const data = await signToVoice(text);
    const audio = new Audio(`http://localhost:5000${data.audio}`);
    audio.play();
  };

  return (
    <button
      onClick={speak}
      className="mt-6 bg-green-500 px-6 py-2 rounded-lg text-white"
    >
      🔊 Speak Output
    </button>
  );
}

export default SignToVoice;