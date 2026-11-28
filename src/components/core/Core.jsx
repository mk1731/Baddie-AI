
import { useEffect, useRef } from "react";

function Core({ mode, onMicClick }) {
  const coreRef = useRef(null);

  useEffect(() => {
    if (mode !== "listening") return;

    let stream;
    let audioContext;
    let analyser;
    let animationFrame;
    let active = true;

    const startAudioAnalysis = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });

        if (!active) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        const AudioContextClass =
          window.AudioContext || window.webkitAudioContext;

        audioContext = new AudioContextClass();
        analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.75;

        const source = audioContext.createMediaStreamSource(stream);
        source.connect(analyser);

        const data = new Uint8Array(analyser.fftSize);

        const updateLevel = () => {
          if (!active || !coreRef.current) return;

          analyser.getByteTimeDomainData(data);

          let sum = 0;

          for (const value of data) {
            const normalized = (value - 128) / 128;
            sum += normalized * normalized;
          }

          const rms = Math.sqrt(sum / data.length);
          const level = Math.min(1, rms * 5);

          coreRef.current.style.setProperty(
            "--audio-level",
            level.toFixed(3)
          );

          animationFrame = requestAnimationFrame(updateLevel);
        };

        updateLevel();
      } catch (error) {
        console.warn("Audio visualization unavailable:", error);
      }
    };

    startAudioAnalysis();

    return () => {
      active = false;
      cancelAnimationFrame(animationFrame);

      stream?.getTracks().forEach((track) => track.stop());

      if (audioContext && audioContext.state !== "closed") {
        audioContext.close();
      }

      if (coreRef.current) {
        coreRef.current.style.setProperty("--audio-level", "0");
      }
    };
  }, [mode]);

  return (
    <div
      ref={coreRef}
      className={`core-container ${mode}`}
    >
      <div className="core-halo" />

      <div className="core-ring ring-one" />
      <div className="core-ring ring-two" />
      <div className="core-ring ring-three" />
      <div className="core-ring ring-four" />

      <div className="core-orbit orbit-one"><span /></div>
      <div className="core-orbit orbit-two"><span /></div>

      <div className="core-center">
        <div className="center-inner">
          <button
            className="core-microphone"
            onClick={onMicClick}
            aria-label={
              mode === "listening" ? "Stop listening" : "Start listening"
            }
            title={mode === "listening" ? "Stop listening" : "Start listening"}
          >
            {mode === "listening" ? (
              <svg viewBox="0 0 24 24" fill="none">
                <rect
                  x="7"
                  y="7"
                  width="10"
                  height="10"
                  rx="2"
                  fill="currentColor"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none">
                <rect
                  x="9"
                  y="3"
                  width="6"
                  height="12"
                  rx="3"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M5.5 11.5V12a6.5 6.5 0 0 0 13 0v-.5M12 18.5V22m-3.5 0h7"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div className="core-coordinates">
        <span>CORE 01</span>
        <span>{mode === "listening" ? "RECEIVING AUDIO" : "AI ACTIVE"}</span>
      </div>
    </div>
  );
}

export default Core;
