import React, { useState, useEffect } from "react";
import OpenAI from "openai";
import "./AiChat.css";

const AiChat = ({ setIsChatOpen }) => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const apiKey = process.env.REACT_APP_OPENAI_API_KEY;

  const client = new OpenAI({
    apiKey,
    dangerouslyAllowBrowser: true,
  });

  useEffect(() => {
    const saved = localStorage.getItem("aiChatMessages");
    if (saved) setMessages(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (messages.length > 0)
      localStorage.setItem("aiChatMessages", JSON.stringify(messages));
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "너는 반려동물 건강 상담 전문가야." },
          ...messages,
          userMessage,
        ],
      });

      const aiMessage = {
        role: "assistant",
        content: response.choices[0].message.content,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("OpenAI API 호출 실패:", error);
      alert("AI 응답을 불러오지 못했습니다. .env의 API 키를 확인하세요.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  const clearChat = () => {
    if (window.confirm("상담 기록을 모두 삭제하시겠습니까?")) {
      setMessages([]);
      localStorage.removeItem("aiChatMessages");
    }
  };

  const handleOutsideClick = (e) => {
    if (e.target.classList.contains("chat-modal")) {
      setIsChatOpen(false);
    }
  };

  return (
    <div className="chat-modal" onClick={handleOutsideClick}>
      <div className="chat-box">
        <div className="chat-header">
          <h3>🐶 반려동물 AI 상담</h3>
          <div className="chat-buttons">
            <button className="clear-btn" onClick={clearChat}>
              🗑 초기화
            </button>
            <button className="close-btn" onClick={() => setIsChatOpen(false)}>
              ✖ 닫기
            </button>
          </div>
        </div>

        <div className="chat-body">
          {messages.length === 0 ? (
            <p className="empty-msg">반려동물 건강 관련 질문을 입력해보세요!</p>
          ) : (
            messages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.role}`}>
                <strong>{msg.role === "user" ? "👤 나" : "🤖 AI"}</strong>
                <p>{msg.content}</p>
              </div>
            ))
          )}
          {loading && <p className="loading-msg">AI가 생각 중입니다...</p>}
        </div>

        <div className="chat-input">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="반려동물 건강 관련 질문을 입력하세요..."
          />
          <button onClick={sendMessage}>보내기</button>
        </div>
      </div>
    </div>
  );
};

export default AiChat;
