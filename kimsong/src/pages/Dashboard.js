import React from "react";
import "../App.css";
import { usePets } from "../context/PetsContext";

function Dashboard({ setIsChatOpen }) {
  const { pets } = usePets();

  return (
    <main className="main-content">
      <header className="header">
        <h1>PETLY</h1>
        <p>사랑하는 반려동물의 건강을 체계적으로 관리하고 모니터링하세요.</p>
      </header>

      {/* 상단 차트 / 지도 / AI 상담 박스 */}
      <section className="top-section">
        <div className="card chart">
          <h3>전체 건강 점수</h3>
          <div className="bars">
            {["월", "화", "수", "목", "금", "토", "일"].map((day, i) => (
              <div key={i} className="bar-wrap">
                <div className="bar" style={{ height: `${40 + i * 10}px` }}></div>
                <span>{day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card map">
          <iframe
            title="map"
            className="map-frame"
            src="https://map.kakao.com/"
          ></iframe>
        </div>

        <div className="card side-box">
          <div className="circle half">
            <div className="circle-text">
              <h3>70%</h3>
              <p>일일 건강 점수</p>
            </div>
          </div>
          <button className="ai-btn" onClick={() => setIsChatOpen(true)}>
            📁 반려동물 AI 상담
          </button>
        </div>
      </section>

      <section className="my-pets-panel">
        <div className="my-pets-title">
          <h3>내 반려동물</h3>
          <span>{pets.length}마리 등록됨</span>
        </div>
        <div className="my-pets-scroll">
          {pets.map((pet) => (
            <div key={pet.id} className="my-pet-pill">
              <img src={pet.image || "/result_image.png"} alt={pet.name} />
              <div className="my-pet-text">
                <strong>{pet.name}</strong>
                <span>
                  {pet.species} · {pet.age || "-"}
                </span>
              </div>
              <span
                className={`pill-status ${
                  pet.status === "예방 완료" ? "done" : pet.status === "예방 예정" ? "plan" : ""
                }`}
              >
                {pet.status || "예방 중"}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
