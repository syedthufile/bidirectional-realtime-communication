import { useState, useEffect, useRef } from "react";

export default function SpeechToSign() {
  const [text, setText] = useState("");
  const [gifs, setGifs] = useState([]);
  const [idx, setIdx] = useState(0);
  const [status, setStatus] = useState("Ready");
  const [state, setState] = useState(""); // live, loading, error
  const [listening, setListening] = useState(false);

  const BASE = `http://${window.location.hostname}:5000`;

  const intervalRef = useRef(null);
  const recognitionRef = useRef(null);

  // 🔥 CONVERT
  const doConvert = async (input = text) => {
    if (!input.trim()) return;

    setState("loading");
    setStatus("Processing...");
    setGifs([]);

    try {
      const res = await fetch(`${BASE}/text-to-sign`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ text: input })
      });

      const data = await res.json();

      let list = data.gifs || [];

      // 🔥 FIX URL
      list = list.map(u => u.startsWith("http") ? u : BASE + u);

      setGifs(list);
      setIdx(0);

      setState("live");
      setStatus("Displaying");

    } catch {
      setState("error");
      setStatus("Connection failed");
    }
  };

  // 🔥 LOOP
  useEffect(() => {
    if (!gifs.length) return;

    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setIdx(prev => (prev + 1) % gifs.length);
    }, 1600);

    return () => clearInterval(intervalRef.current);
  }, [gifs]);

  // 🎤 MIC
  const toggleMic = () => {
    listening ? stopMic() : startMic();
  };

  const startMic = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;

    const rec = new SR();
    rec.continuous = true;
    rec.lang = "en-US";

    rec.start();
    recognitionRef.current = rec;
    setListening(true);
    setState("live");
    setStatus("Listening...");

    rec.onresult = (e) => {
      const speech = e.results[e.results.length - 1][0].transcript;
      setText(speech);
      doConvert(speech);
    };

    rec.onerror = () => stopMic();
    rec.onend = () => stopMic();
  };

  const stopMic = () => {
    recognitionRef.current?.stop();
    setListening(false);
    setStatus("Ready");
    setState("");
  };

  return (
    <div className="max-w-md mx-auto p-6">

      {/* HEADER */}
      <p className="text-xs uppercase text-gray-400 mb-1">Sign Language</p>
      <h2 className="text-xl font-medium mb-1">Speak & Sign</h2>
      <p className="text-sm text-gray-400 mb-6">
        Type or speak — see it translated in real time.
      </p>

      {/* INPUT */}
      <div className="flex gap-2 mb-3">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter a word or phrase…"
          className="flex-1 px-3 py-2 rounded-lg border border-gray-600 bg-black text-white"
        />

        <button
          onClick={toggleMic}
          className={`w-10 h-10 rounded-lg border flex items-center justify-center ${
            listening ? "bg-red-200 border-red-500" : "bg-black border-gray-600"
          }`}
        >
          🎤
        </button>
      </div>

      {/* CONVERT */}
      <button
        onClick={() => doConvert()}
        className="w-full py-2 rounded-lg border border-gray-600 mb-5"
      >
        Convert to sign language
      </button>

      {/* STAGE */}
      <div className="h-64 border rounded-lg flex items-center justify-center bg-gray-900 mb-3">

        {gifs.length > 0 ? (
          <img
            src={gifs[idx]}
            onError={(e) => e.target.src = gifs[0]}
            className="h-full object-contain transition-opacity duration-300"
          />
        ) : (
          <div className="text-center text-gray-500">
            Signs will appear here
          </div>
        )}

      </div>

      {/* STATUS */}
      <div className="flex justify-between text-sm text-gray-400">
        <span>
          <span className={`inline-block w-2 h-2 rounded-full mr-2 ${
            state === "live" ? "bg-green-500" :
            state === "loading" ? "bg-blue-500 animate-pulse" :
            state === "error" ? "bg-red-500" : "bg-gray-500"
          }`} />
          {status}
        </span>

        <span>
          {text ? text.split(" ").length + " words" : ""}
        </span>
      </div>

    </div>
  );
}