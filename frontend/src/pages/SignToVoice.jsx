import { useEffect, useRef } from "react";

export default function SignToVoice() {
  const iframeRef = useRef(null);

  useEffect(() => {
    console.log("SignToVoice loaded");

    // 🔥 force reload (fix blank iframe issue sometimes)
    if (iframeRef.current) {
      iframeRef.current.src = iframeRef.current.src;
    }
  }, []);

  return (
    <div className="w-full h-screen bg-black overflow-hidden">

      <iframe
        ref={iframeRef}
        src="/signspeak_expanded.html"
        title="Sign to Voice"
        className="w-full h-full border-none"

        // 🔥 IMPORTANT for camera
        allow="camera; microphone; fullscreen"
        allowFullScreen

        // 🔥 mobile safari fix
        sandbox="allow-same-origin allow-scripts allow-forms allow-pointer-lock allow-camera"
      />

    </div>
  );
}