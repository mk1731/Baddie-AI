
import { useEffect, useRef } from "react";

function Transcript({ messages, interimText }) {
  const contentRef = useRef(null);

  useEffect(() => {
    const element = contentRef.current;

    if (element) {
      element.scrollTo({
        top: element.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, interimText]);

  return (
    <aside className="transcript-panel">
      <div className="transcript-heading">
        <div>
          <span className="transcript-eyebrow">LIVE CONNECTION</span>
          <h3>Conversation</h3>
        </div>

        <span className="live-indicator">
          <span />
          LIVE
        </span>
      </div>

      <div className="transcript-content" ref={contentRef}>
        {messages.length === 0 && !interimText ? (
          <div className="transcript-empty">
            <div className="empty-line" />
            <p>Your conversation will appear here.</p>
            <span>Tap the core to start speaking.</span>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <div className="transcript-message" key={message.id}>
                <span className="message-role">
                  {message.role === "user" ? "YOU" : "BADDIE"}
                </span>
                <p>{message.text}</p>
              </div>
            ))}

            {interimText && (
              <div className="transcript-message">
                <span className="message-role">YOU / LISTENING</span>
                <p className="interim-text">{interimText}</p>
              </div>
            )}
          </>
        )}
      </div>
    </aside>
  );
}

export default Transcript;
