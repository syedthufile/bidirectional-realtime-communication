import { Routes, Route, Navigate } from "react-router-dom";

// 📄 Pages
import Home from "./pages/Home";
import MainUI from "./pages/MainUI";
import SignToVoice from "./pages/SignToVoice";

function App() {
  return (
    <div className="w-screen h-screen bg-black text-white overflow-hidden">

      <Routes>

        {/* 🏠 Home */}
        <Route path="/" element={<Home />} />

        {/* 🎤 Speech → Sign (Main UI) */}
        <Route
          path="/voice"
          element={<MainUI mode="voice" />}
        />

        {/* 🤟 Sign → Voice (inside MainUI for consistency) */}
        <Route
          path="/sign"
          element={<MainUI mode="sign" />}
        />

        {/* 🔁 Redirect unknown routes */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </div>
  );
}

export default App;