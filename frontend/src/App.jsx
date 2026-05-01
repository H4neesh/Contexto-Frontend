import { useState }   from "react";
import Landing        from "./components/Landing";
import ChatWindow     from "./components/ChatWindow";
import UploadPanel    from "./components/UploadPanel";
import "./App.css";
import "./components/Landing.css";

export default function App() {
  const [showApp, setShowApp] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "👋 Hi! I'm Contexto. Upload your lesson plans or curriculum documents, then ask me anything about them.",
    },
  ]);

  const sendMessage = async (question) => {
    // add user message right away so it feels responsive
    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setMessages((prev) => [
      ...prev,
      { role: "assistant", text: "Thinking...", loading: true },
    ]);

    try {
      const res = await fetch("http://localhost:8000/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev.filter((m) => !m.loading),
        {
          role: "assistant",
          text: data.answer,
          sources: data.sources,
          flagged: data.flagged,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev.filter((m) => !m.loading),
        {
          role: "assistant",
          text: "❌ Couldn't reach the Contexto backend. Is it running?",
          error: true,
        },
      ]);
    }
  };

  // show landing page until user clicks "Launch App"
  if (!showApp) {
    return <Landing onEnterApp={() => setShowApp(true)} />;
  }

  return (
    <div className="app">
      <header>
        <div className="app-header-inner">
          <div
            className="app-logo"
            onClick={() => setShowApp(false)}
            title="Back to home"
          >
            <span className="app-logo-dot" />
            Contexto
          </div>
          <p>Document-aware assistant for educators</p>
        </div>
      </header>
      <div className="main">
        <UploadPanel />
        <ChatWindow messages={messages} onSend={sendMessage} />
      </div>
    </div>
  );
}
