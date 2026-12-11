import { useEffect, useRef, useState } from "react";
import Icon from "../ui/Icon";
import { bookConsultation } from "../../data/contact";

function Chat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<string[]>([
    "Hi, I’m the Haus demo assistant. What can I help with?",
  ]);
  const [text, setText] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const send = (value: string) => {
    if (!value.trim()) return;
    setMessages((m) => [
      ...m,
      value,
      "Thanks — based on that, a consultation is the best next step. I can help you get started.",
    ]);
    setText("");
  };

  // Keep the newest message in view.
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  // Escape closes the panel and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="chat">
      <button
        ref={toggleRef}
        className="chat-toggle"
        aria-label={open ? "Close chat" : "Ask Haus"}
        aria-expanded={open}
        aria-controls="chat-panel"
        onClick={() => setOpen(!open)}
      >
        <Icon name={open ? "close" : "message"} />
        {!open && <span>Ask Haus</span>}
      </button>
      {/* Always mounted so it can animate out as well as in; inert while closed. */}
      <div
        id="chat-panel"
        className={open ? "chat-panel open" : "chat-panel"}
        role="dialog"
        aria-label="Haus Assistant"
        inert={!open}
      >
        <div className="chat-head">
          <div>
            <strong>Haus Assistant</strong>
            <span>
              <i /> Demo functionality
            </span>
          </div>
          <button aria-label="Close chat" onClick={() => setOpen(false)}>
            <Icon name="close" />
          </button>
        </div>
        <div className="chat-messages" ref={listRef} aria-live="polite">
          {messages.map((m, i) => (
            <p className={i % 2 ? "user" : "bot"} key={i}>
              {m}
            </p>
          ))}
        </div>
        {messages.length < 3 && (
          <div className="suggestions">
            {["Which service suits me?", "How does staging work?"].map((x) => (
              <button onClick={() => send(x)} key={x}>
                {x}
              </button>
            ))}
          </div>
        )}
        <div className="chat-input">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send(text)}
            placeholder="Type a message"
            aria-label="Message"
          />
          <button aria-label="Send message" onClick={() => send(text)}>
            <Icon name="arrow" />
          </button>
        </div>
        <div className="chat-escalate">
          <button onClick={() => window.alert("Demo: opening WhatsApp.")}>
            WhatsApp
          </button>
          <button onClick={bookConsultation}>Email us</button>
        </div>
      </div>
    </div>
  );
}

export default Chat;
