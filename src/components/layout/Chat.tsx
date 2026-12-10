import { useState } from "react";
import Icon from "../ui/Icon";
import type { PublicPage } from "../../types";

function Chat({ go }: { go: (p: PublicPage) => void }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<string[]>([
    "Hi, I’m the Haus demo assistant. What can I help with?",
  ]);
  const [text, setText] = useState("");
  const send = (value: string) => {
    if (!value.trim()) return;
    setMessages([
      ...messages,
      value,
      "Thanks — based on that, a consultation is the best next step. I can help you get started.",
    ]);
    setText("");
  };
  return (
    <div className="chat">
      <button className="chat-toggle" onClick={() => setOpen(!open)}>
        <Icon name={open ? "close" : "message"} />
        {!open && <span>Ask Haus</span>}
      </button>
      {open && (
        <div className="chat-panel">
          <div className="chat-head">
            <div>
              <strong>Haus Assistant</strong>
              <span>
                <i /> Demo functionality
              </span>
            </div>
            <button onClick={() => setOpen(false)}>
              <Icon name="close" />
            </button>
          </div>
          <div className="chat-messages">
            {messages.map((m, i) => (
              <p className={i % 2 ? "user" : "bot"} key={`${m}-${i}`}>
                {m}
              </p>
            ))}
          </div>
          {messages.length < 3 && (
            <div className="suggestions">
              {["Which service suits me?", "How does staging work?"].map(
                (x) => (
                  <button onClick={() => send(x)} key={x}>
                    {x}
                  </button>
                ),
              )}
            </div>
          )}
          <div className="chat-input">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(text)}
              placeholder="Type a message"
            />
            <button onClick={() => send(text)}>
              <Icon name="arrow" />
            </button>
          </div>
          <div className="chat-escalate">
            <button onClick={() => window.alert("Demo: opening WhatsApp.")}>
              WhatsApp
            </button>
            <button
              onClick={() => {
                go("contact");
                setOpen(false);
              }}
            >
              Enquiry form
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Chat;
