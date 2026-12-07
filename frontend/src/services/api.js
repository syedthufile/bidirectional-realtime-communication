const BASE = "http://localhost:5000";

// 🔥 COMMON FETCH HANDLER
const handleResponse = async (res) => {
  let data;

  try {
    data = await res.json();
  } catch (err) {
    throw new Error("Invalid JSON response from server");
  }

  if (!res.ok) {
    throw new Error(data?.error || "Server error");
  }

  return data;
};

// 🔤 TEXT → SIGN
export const textToSign = async (text) => {
  try {
    const res = await fetch(`${BASE}/text-to-sign`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });

    const data = await handleResponse(res);

    return data;

  } catch (err) {
    console.error("❌ TEXT → SIGN ERROR:", err.message);
    throw err;
  }
};

// 🔊 SIGN → VOICE
export const signToVoice = async (text) => {
  try {
    const res = await fetch(`${BASE}/sign-to-voice`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });

    const data = await handleResponse(res);

    return data;

  } catch (err) {
    console.error("❌ SIGN → VOICE ERROR:", err.message);
    throw err;
  }
};

// 🎥 GESTURE → TEXT (OPTIONAL FUTURE)
export const gestureToText = async (imageFile) => {
  try {
    const formData = new FormData();
    formData.append("image", imageFile);

    const res = await fetch(`${BASE}/gesture-to-text`, {
      method: "POST",
      body: formData,
    });

    const data = await handleResponse(res);

    return data;

  } catch (err) {
    console.error("❌ GESTURE ERROR:", err.message);
    throw err;
  }
};