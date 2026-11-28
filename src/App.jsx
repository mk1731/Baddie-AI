
import { useEffect, useRef, useState } from "react";
import Header from "./components/layout/Header";
import Core from "./components/core/Core";
import Transcript from "./components/transcript/Transcript";
import "./App.css";
import { sendMessage } from "./services/ai";

function App() {
  const speakReply = (text) => {
  if (!("speechSynthesis" in window)) {
    setNotice("Voice output is not supported in this browser.");
    return;
  }

  window.speechSynthesis.cancel();

  // Pause listening so BADDIE doesn't hear its own voice.
  speakingRef.current = true;
  recognitionRef.current?.stop();

  const utterance = new SpeechSynthesisUtterance(text);

  utterance.lang = "en-US";
  utterance.rate = 1;
  utterance.pitch = 1;
  utterance.volume = 1;

  const voices = window.speechSynthesis.getVoices();
  const preferredVoice = voices.find(
    (voice) => voice.lang === "en-US"
  );

  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }

  utterance.onend = () => {
    speakingRef.current = false;

    if (shouldListenRef.current) {
      startRecognitionRef.current?.();
    }
  };

  utterance.onerror = () => {
    speakingRef.current = false;
    setNotice("Voice playback failed.");

    if (shouldListenRef.current) {
      startRecognitionRef.current?.();
    }
  };

  window.speechSynthesis.speak(utterance);
};
  const conversationRef = useRef([]);

const handleUserMessage = async (text) => {
  const userMessage = {
    role: "user",
    text,
    id: Date.now() + Math.random(),
  };

  setMessages((previous) => [...previous, userMessage]);

  const updatedConversation = [
    ...conversationRef.current,
    { role: "user", content: text },
  ];

  conversationRef.current = updatedConversation; localStorage.setItem(
  "baddie_conversation",
  JSON.stringify(updatedConversation)
);
localStorage.setItem(
  "baddie_conversation",
  JSON.stringify(conversationRef.current)
);

  setNotice("BADDIE is thinking...");

  try {
    const reply = await sendMessage(updatedConversation);
    speakReply(reply);

    conversationRef.current = [
      ...updatedConversation,
      { role: "assistant", content: reply },
    ];

    setMessages((previous) => [
      ...previous,
      {
        role: "assistant",
        text: reply,
        id: Date.now() + Math.random(),
      },
    ]);

    setNotice(
      shouldListenRef.current
        ? "Listening to you..."
        : "BADDIE is ready"
    );
  } catch (error) {
    console.error("BADDIE response error:", error);
    setNotice(error.message || "Could not connect to BADDIE.");
  }
};
  const [mode, setMode] = useState("idle");
  const [messages, setMessages] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("baddie_messages")) || [];
  } catch {
    return [];
  }
});
  const [interimText, setInterimText] = useState("");
  const [notice, setNotice] = useState("Ready when you are");
  const [activePanel, setActivePanel] = useState(null);

  const recognitionRef = useRef(null);
  const shouldListenRef = useRef(false);
  const startRecognitionRef = useRef(null);
  const speakingRef = useRef(false);

  const startRecognition = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      shouldListenRef.current = false;
      setNotice("Please use Google Chrome for voice recognition.");
      setMode("idle");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
recognition.continuous = true;
recognition.interimResults = true;
recognition.maxAlternatives = 5;

    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setMode("listening");
      setNotice("Listening to you...");
    };

    recognition.onresult = (event) => {
      let finalText = "";
      let currentInterim = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
let text = event.results[i][0].transcript.trim();

text = text.replace(
  /\b(buddy|paddy|maddy|baddy|daddy|bady)\b/gi,
  (match) => {
    return "BADDIE";
  }
);
        if (event.results[i].isFinal) {
          if (text) finalText += (finalText ? " " : "") + text;
        } else {
          currentInterim += (currentInterim ? " " : "") + text;
        }
      }

      if (finalText) {
  handleUserMessage(finalText);
}

      setInterimText(currentInterim);
    };

    recognition.onerror = (event) => {
      if (
        ["not-allowed", "service-not-allowed", "audio-capture"].includes(
          event.error
        )
      ) {
        shouldListenRef.current = false;
        setMode("idle");
        setNotice(
          event.error === "not-allowed"
            ? "Microphone permission denied."
            : "Microphone unavailable. Check your device settings."
        );
      } else if (event.error === "network") {
        setNotice("Speech service connection interrupted.");
      }
    };

    recognition.onend = () => {
      if (recognitionRef.current === recognition) {
        recognitionRef.current = null;
      }

      if (shouldListenRef.current && !speakingRef.current) {
        setTimeout(() => {
           if (!shouldListenRef.current) {
            startRecognitionRef.current?.();
          }
        }, 300);
      } else {
        setMode("idle");
        setInterimText("");
        setNotice("Ready when you are");
      }
    };

    try {
      recognition.start();
    } catch (error) {
      console.error("Recognition start error:", error);
      shouldListenRef.current = false;
      setMode("idle");
      setNotice("Could not start listening. Try again.");
    }
  };

  startRecognitionRef.current = startRecognition;

  const handleMicClick = () => {
    if (shouldListenRef.current) {
      shouldListenRef.current = false;
      recognitionRef.current?.stop();
      setMode("idle");
      setInterimText("");
      setNotice("Listening stopped");
      return;
    }

    shouldListenRef.current = true;
    setInterimText("");
    startRecognition();
  };

  const togglePanel = (panel) => {
    setActivePanel((current) => (current === panel ? null : panel));
  };

  useEffect(() => {
    return () => {
      shouldListenRef.current = false;
      recognitionRef.current?.abort();
    };
  }, []);
  useEffect(() => {
  localStorage.setItem(
    "baddie_messages",
    JSON.stringify(messages)
  );
}, [messages]);

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <Header
        onHistory={() => togglePanel("history")}
        onSettings={() => togglePanel("settings")}
      />

      {activePanel && (
        <section className="utility-panel">
          <div className="utility-heading">
            <span>{activePanel === "history" ? "CONVERSATION HISTORY" : "SETTINGS"}</span>
            <button
              className="utility-close"
              onClick={() => setActivePanel(null)}
              aria-label="Close panel"
            >
              ×
            </button>
          </div>

          {activePanel === "history" ? (
            <div className="history-list">
              {messages.length === 0 ? (
                <p>No conversations yet.</p>
              ) : (
                messages.map((message) => (
                  <div className="history-item" key={message.id}>
                    <span>YOU</span>
                    <p>{message.text}</p>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="settings-content">
              <p>VOICE RECOGNITION</p>
              <span>Language: English (United States)</span>
              <span>Engine: Browser Speech Recognition</span>
              <p>VOICE OUTPUT</p>
              <span>Voice output will be configured in a later milestone.</span>
            </div>
          )}
        </section>
      )}

      <section className="assistant-stage">
        <div className="stage-label">
          <span className={`status-dot ${mode}`} />
          BADDIE SYSTEM / {mode.toUpperCase()}
        </div>

        <Core mode={mode} onMicClick={handleMicClick} />

        <div className="assistant-brand">
          <h1>BADDIE <span>AI</span></h1>
          <p>YOUR PERSONAL INTELLIGENCE</p>
        </div>

        <p className="assistant-status">{notice}</p>
      </section>

      <Transcript messages={messages} interimText={interimText} />

      
<footer className="app-footer">
  <div className="footer-credit">
    <span className="footer-label">Mastermind Behind Baddie-AI </span>
    <span className="developer-credit">
        <strong>   Mayuresh Patil</strong>
      
    </span>
  </div>

  <span className="footer-version">VERSION 01.02</span>
</footer>

    </main>
  );
}

export default App;
