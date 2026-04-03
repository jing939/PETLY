// Health.js
import React, { useState, useEffect } from "react";
import "./Health.css";

export default function Health() {
  const [vaccines, setVaccines] = useState(() => {
    const saved = localStorage.getItem("vaccines");
    return saved ? JSON.parse(saved) : [];
  });

  const [isAddModal, setIsAddModal] = useState(false);
  const [isEditModal, setIsEditModal] = useState(null);

  const [form, setForm] = useState({
    name: "",
    pet: "",
    date: "",
  });

  // 🔥 데이터 변경될 때마다 localStorage로 저장
  useEffect(() => {
    localStorage.setItem("vaccines", JSON.stringify(vaccines));
  }, [vaccines]);

  const openAdd = () => {
    setForm({ name: "", pet: "", date: "" });
    setIsAddModal(true);
  };

  const openEdit = (item) => {
    setForm(item);
    setIsEditModal(item.id);
  };

  const handleSubmit = () => {
    if (!form.name || !form.pet || !form.date) return;

    const newItem = {
      ...form,
      id: Date.now(),
    };

    setVaccines([...vaccines, newItem]);
    setIsAddModal(false);
  };

  const handleEditSubmit = () => {
    setVaccines(
      vaccines.map((v) =>
        v.id === isEditModal ? { ...form, id: v.id } : v
      )
    );
    setIsEditModal(null);
  };

  const deleteItem = (id) => {
    setVaccines(vaccines.filter((v) => v.id !== id));
  };

  return (
    <div className="health-container">
      <h2 className="health-title">예방접종 관리</h2>

      <div className="list-box">
        {vaccines.length === 0 ? (
          <p className="empty">등록된 예방접종 일정이 없습니다.</p>
        ) : (
          vaccines.map((v) => (
            <div className="vaccine-card" key={v.id}>
              <div className="vaccine-info">
                <h4>{v.name}</h4>
                <p>반려동물: {v.pet}</p>
                <p>날짜: {v.date}</p>
              </div>

              <div className="btn-area">
                <button onClick={() => openEdit(v)} className="edit-btn">
                  수정
                </button>
                <button
                  onClick={() => deleteItem(v.id)}
                  className="delete-btn"
                >
                  삭제
                </button>
              </div>
            </div>
          ))
        )}

        <button className="add-btn" onClick={openAdd}>
          + 새 접종 일정 추가
        </button>
      </div>

      {/* 추가 모달 */}
      {isAddModal && (
        <div className="modal-bg">
          <div className="modal">
            <h3>새 예방접종 일정 추가</h3>

            <input
              type="text"
              placeholder="접종 이름"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="반려동물 이름"
              value={form.pet}
              onChange={(e) =>
                setForm({ ...form, pet: e.target.value })
              }
            />

            <input
              type="date"
              value={form.date}
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
            />

            <div className="modal-buttons">
              <button className="submit-btn" onClick={handleSubmit}>
                추가
              </button>
              <button
                className="close-btn red"
                onClick={() => setIsAddModal(false)}
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 수정 모달 */}
      {isEditModal && (
        <div className="modal-bg">
          <div className="modal">
            <h3>예방접종 일정 수정</h3>

            <input
              type="text"
              placeholder="접종 이름"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="반려동물 이름"
              value={form.pet}
              onChange={(e) =>
                setForm({ ...form, pet: e.target.value })
              }
            />

            <input
              type="date"
              value={form.date}
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
            />

            <div className="modal-buttons">
              <button className="submit-btn" onClick={handleEditSubmit}>
                수정 완료
              </button>
              <button
                className="close-btn red"
                onClick={() => setIsEditModal(null)}
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
