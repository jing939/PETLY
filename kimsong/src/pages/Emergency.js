import React, { useState } from "react";
import "../App.css";

function Emergency() {
  const [emergencyModal, setEmergencyModal] = useState(null);

  const closeModal = () => setEmergencyModal(null);

  const renderContent = () => {
    switch (emergencyModal) {
      case "guide":
        return (
          <div>
            <h3>응급상황 대응 기본 가이드</h3>
            <p>
              호흡 곤란, 의식 저하, 격한 구토·설사, 피를 토하거나 배설하는 경우 즉시 동물병원에
              내원해야 합니다.
            </p>
            <ul>
              <li>호흡이 규칙적인지, 잇몸 색이 옅은지 확인하세요.</li>
              <li>심한 통증이 의심되면 억지로 만지지 말고 안정된 자세를 유지시킵니다.</li>
              <li>
                <span className="tooltip">
                  쇼크 의심
                  <span className="tooltip-content">
                    잇몸이 창백하고 차갑거나, 심하게 떨고 의식이 몽롱한 경우를 말합니다.
                  </span>
                </span>
                가 되면 담요로 체온을 유지하면서 즉시 이동하세요.
              </li>
            </ul>
          </div>
        );
      case "toxic":
        return (
          <div>
            <h3>위험 물질 섭취 대응</h3>
            <p>
              초콜릿, 포도, 양파, 사람용 약, 살충제·세제 등을 먹었을 가능성이 있다면 자가 처치보다
              병원 방문이 우선입니다.
            </p>
            <ul>
              <li>무엇을, 얼마나, 언제 먹었는지 가능하면 메모해 두세요.</li>
              <li>억지로 토하게 하거나 우유·물 등을 많이 먹이지 않습니다.</li>
              <li>
                포장지 사진을 찍어두면
                <span className="tooltip">
                  해독제 선택
                  <span className="tooltip-content">
                    성분에 따라 동물병원에서 사용하는 해독제 종류가 달라집니다.
                  </span>
                </span>
                에 큰 도움이 됩니다.
              </li>
            </ul>
          </div>
        );
      case "hospital":
        return (
          <div>
            <h3>응급 동물병원 방문 팁</h3>
            <p>내원 전 전화로 증상을 간단히 알리면 더 빠르게 준비할 수 있습니다.</p>
            <ul>
              <li>이동장(케이지)에 넣어 이동하고, 목줄·하네스는 느슨하게 해주세요.</li>
              <li>최근 복용 중인 약, 검사 기록이 있다면 함께 가져가세요.</li>
              <li>
                야간·휴일에는
                <span className="tooltip">
                  추가 진료비
                  <span className="tooltip-content">
                    응급·야간 진료는 시간대에 따라 기본 진찰비가 더 붙을 수 있습니다.
                  </span>
                </span>
                가 발생할 수 있다는 점도 미리 안내받으세요.
              </li>
            </ul>
          </div>
        );
      case "ai":
        return (
          <div>
            <h3>AI 상담 활용 가이드</h3>
            <p>
              애매한 증상이나 생활 관리 팁은 AI 상담을 먼저 이용해보되, 응급이 의심되면 반드시
              수의사의 진료를 받으세요.
            </p>
            <ul>
              <li>나이, 품종, 현재 먹는 사료·약 정보를 함께 적으면 더 정확한 답변을 받을 수 있습니다.</li>
              <li>사진이나 동영상이 있으면 수의사 진료 시 큰 도움이 되니 따로 보관해두세요.</li>
            </ul>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="emergency-page">
      <h2>응급상황 대응가이드</h2>

      <div className="emergency-grid">
        <div className="emergency-card red" onClick={() => setEmergencyModal("guide")}>
          <div className="icon">⚠️</div>
          <h4>응급상황 대응가이드</h4>
          <p>위험한 증상을 빠르게 확인하세요</p>
          <span className="arrow">›</span>
        </div>

        <div className="emergency-card peach" onClick={() => setEmergencyModal("toxic")}>
          <div className="icon">🧪</div>
          <h4>위험 물질 섭취 대응</h4>
          <p>위험 물질 섭취 시 즉시 대응법</p>
          <span className="arrow">›</span>
        </div>

        <div className="emergency-card blue" onClick={() => setEmergencyModal("hospital")}>
          <div className="icon">🏥</div>
          <h4>응급 동물병원</h4>
          <p>24시간 응급 진료 가능한 병원</p>
          <span className="arrow">›</span>
        </div>

        <div className="emergency-card violet" onClick={() => setEmergencyModal("ai")}>
          <div className="icon">🤖</div>
          <h4>반려동물 AI 상담</h4>
          <p>AI에게 반려동물 고민을 질문하세요</p>
          <span className="arrow">›</span>
        </div>
      </div>

      {emergencyModal && (
        <div className="modal-bg" onClick={closeModal}>
          <div className="modal emergency-modal" onClick={(e) => e.stopPropagation()}>
            {renderContent()}
            <button className="close-btn red" onClick={closeModal}>
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Emergency;
