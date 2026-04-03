import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Pets from "./pages/Pets";
import Health from "./pages/Health";
import Vaccination from "./pages/Vaccination";
import Emergency from "./pages/Emergency";
import AiChat from "./pages/AiChat";
import Login from "./완성/Login";
import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");
  const [isChatOpen, setIsChatOpen] = useState(false);

  const renderPage = () => {
    switch (page) {
      case "dashboard":
        return <Dashboard setIsChatOpen={setIsChatOpen} />;
      case "pets":
        return <Pets />;
      case "vaccination":
        return <Health />;
      case "health":
        return <Vaccination />;
      case "emergency":
        return <Emergency />;
      case "login":
        return <Login />;
      default:
        return <Dashboard setIsChatOpen={setIsChatOpen} />;
    }
  };

  return (
    <div className="App">
      {/* 왼쪽 사이드바 */}
      <Sidebar page={page} setPage={setPage} />

      {/* 메인 콘텐츠 */}
      <main className="content">{renderPage()}</main>

      {/* AI 상담 모달 (버튼 누를 때만 열림) */}
      {isChatOpen && <AiChat setIsChatOpen={setIsChatOpen} />}
    </div>
  );
}

export default App;
