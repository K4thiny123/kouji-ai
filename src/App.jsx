import { useEffect, useRef, useState } from "react";

const starter = {
  role: "assistant",
  content: "Konnichiwa! Ako si KOUJI AI. 🤖\n\nAno ang maitutulong ko sa iyo ngayon?"
};

export default function App() {
  const [messages, setMessages] = useState([starter]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, busy]);

  async function sendMessage(event) {
    event?.preventDefault();
    const text = input.trim();
    if (!text || busy) return;

    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setError("");
    setBusy(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Hindi maipadala ang message.");
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(err.message || "Hindi makakonekta sa server.");
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  function newChat() {
    setMessages([starter]);
    setError("");
    setInput("");
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">K</div><div><b>KOUJI AI</b><small>YOUR AI COMPANION</small></div></div>
        <button className="new-chat" onClick={newChat}>＋ <span>New chat</span></button>
        <div className="side-note"><span className="pulse" /> AI ASSISTANT ONLINE</div>
        <div className="side-bottom"><div className="avatar">K</div><div><b>KOUJI AI</b><small>Personal assistant</small></div></div>
      </aside>

      <section className="chat-area">
        <header className="topbar">
          <div className="mobile-brand"><span className="brand-mark">K</span><b>KOUJI AI</b></div>
          <div className="model-pill"><span className="pulse" /> AI CHAT</div>
          <button className="top-new" onClick={newChat}>＋ New chat</button>
        </header>

        <div className="conversation">
          {messages.length === 1 && (
            <div className="welcome">
              <div className="hero-orb"><span>K</span></div>
              <p className="eyebrow">MEET YOUR AI ASSISTANT</p>
              <h1>Kamusta, kaibigan<span>.</span></h1>
              <p className="welcome-copy">Ako si Kouji. Magtanong, matuto, mag-code, o mag-isip tayo ng bagong ideas.</p>
              <div className="suggestions">
                {["Turuan mo akong mag-program", "Gawan mo ako ng website idea", "Ipaliwanag ang artificial intelligence"].map((s) =>
                  <button key={s} onClick={() => setInput(s)}>{s}<span>↗</span></button>
                )}
              </div>
            </div>
          )}
          <div className="messages">
            {messages.map((m, i) => (
              <article className={`message ${m.role}`} key={i}>
                {m.role === "assistant" && <div className="message-avatar">K</div>}
                <div className="bubble">
                  <div className="message-label">{m.role === "assistant" ? "KOUJI AI" : "YOU"}</div>
                  <div className="message-text">{m.content}</div>
                </div>
              </article>
            ))}
            {busy && <article className="message assistant"><div className="message-avatar">K</div><div className="bubble"><div className="message-label">KOUJI AI</div><div className="typing"><i/><i/><i/></div></div></article>}
            <div ref={bottomRef} />
          </div>
        </div>

        <div className="composer-wrap">
          {error && <div className="error-msg">{error}</div>}
          <form className="composer" onSubmit={sendMessage}>
            <textarea ref={inputRef} rows="1" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }} placeholder="I-type ang iyong message..." />
            <button className="send-button" type="submit" disabled={!input.trim() || busy} aria-label="Send message">↑</button>
          </form>
          <p className="disclaimer">Ang KOUJI AI ay maaaring magkamali. I-verify ang mahahalagang impormasyon.</p>
        </div>
      </section>
    </main>
  );
}