"use client";
import React, { useState, useRef, useEffect } from "react";
import "./styles.css";

const BACKEND_URL = "http://localhost:8000/chat";

export default function Page() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I am Mentor, your university assistant. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    const userMessage = { role: "user", content: input };
    setMessages((msgs) => [...msgs, userMessage]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch(BACKEND_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
      });
      const data = await res.json();
      const botReply = data.answer || "Sorry, I couldn't get a response.";
      setMessages((msgs) => [...msgs, { role: "assistant", content: botReply }]);
    } catch (err) {
      setMessages((msgs) => [...msgs, { role: "assistant", content: "Error: Unable to reach Mentor. Please try again." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chat-container">
      <div className="chat-box">
        <header className="chat-header">
          <div className="mentor-logo">M</div>
          <h1 className="mentor-title">Mentor</h1>
          <span className="mentor-desc">University Chatbot</span>
        </header>
        <main className="chat-main">
          {messages.map((msg, i) => (
            <div key={i} className="message-row">
              <div className={msg.role === "user" ? "message-user" : "message-assistant"}>
                {msg.content}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </main>
        <form onSubmit={sendMessage} className="chat-footer">
          <input
            className="chat-input"
            type="text"
            placeholder="Type your question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            autoFocus
          />
          <button
            type="submit"
            className="send-btn"
            disabled={loading || !input.trim()}
          >
            {loading ? "..." : "Send"}
          </button>
        </form>
      </div>
      <div className="chat-footer-note">Powered by Mentor & Groq Llama-4 | Not affiliated with OpenAI</div>
    </div>
  );
} 