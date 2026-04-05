import React, {useState} from "react";
import api from "../api/axios";

export default function VoiceRecorder() {
  const [text,setText] = useState("");

  const start = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("Speech recognition not supported in this browser.");
    const rec = new SpeechRecognition();
    rec.lang = "en-US";
    rec.onresult = (e) => {
      const t = e.results[0][0].transcript;
      setText(t);
      callBackend(t);
    };
    rec.start();
  };

  const callBackend = async (spoken) => {
    try {
      const res = await api.post("/voice", { text: spoken });
      console.log("NLP result", res.data);
      alert(JSON.stringify(res.data));
    } catch (err) {
      console.error(err);
      alert("Voice processing error");
    }
  };

  return (
    <div>
      <button onClick={start}>Start Voice</button>
      <div>Recognized: {text}</div>
    </div>
  );
}
