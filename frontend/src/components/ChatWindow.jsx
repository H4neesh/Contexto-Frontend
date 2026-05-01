import { useState, useEffect, useRef }  from "react";
import MessageBubble                    from "./MessageBubble";

export default function ChatWindow({ messages, onSend }) {
  const [inputText, setInputText] = useState("");
  const bottomRef = useRef(null);

  // auto scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setInputText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-window">
      <div className="messages">
        {messages.map((msg, idx) => (
          <MessageBubble key={idx} msg={msg} />
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="input-row">
        <input
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about lesson plans, assessments..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}
