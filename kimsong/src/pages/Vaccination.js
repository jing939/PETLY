import React, { useMemo, useState, useEffect } from "react";
import "./Vaccination.css";
import { usePets } from "../context/PetsContext";

export default function Vaccination() {
  const { pets } = usePets();
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());

  const [extraEvents, setExtraEvents] = useState(() => {
    try {
      const stored = localStorage.getItem("vaccineExtraEvents");
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [newEventText, setNewEventText] = useState("");
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("vaccineExtraEvents", JSON.stringify(extraEvents));
  }, [extraEvents]);

  const prevMonth = () => {
    setCurrentMonth((prev) => (prev === 0 ? 11 : prev - 1));
    if (currentMonth === 0) setCurrentYear((y) => y - 1);
  };

  const nextMonth = () => {
    setCurrentMonth((prev) => (prev === 11 ? 0 : prev + 1));
    if (currentMonth === 11) setCurrentYear((y) => y + 1);
  };

  const openEditModal = () => {
    setIsEditModalOpen(true);
  };

  const petsEvents = useMemo(() => {
    const map = {};
    pets.forEach((pet) => {
      if (pet.lastVaccine) {
        map[pet.lastVaccine] = map[pet.lastVaccine] || [];
        map[pet.lastVaccine].push(`${pet.name} 마지막 접종`);
      }
      if (pet.nextVaccine) {
        map[pet.nextVaccine] = map[pet.nextVaccine] || [];
        map[pet.nextVaccine].push(`${pet.name} 다음 접종`);
      }
    });
    return map;
  }, [pets]);

  const mergedEvents = useMemo(() => {
    const result = { ...petsEvents };
    Object.entries(extraEvents).forEach(([date, list]) => {
      if (!result[date]) {
        result[date] = [...list];
      } else {
        result[date] = [...result[date], ...list];
      }
    });
    return result;
  }, [petsEvents, extraEvents]);

  const getCalendarDays = () => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const lastDate = new Date(currentYear, currentMonth + 1, 0).getDate();

    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push({ day: null });
    }

    for (let d = 1; d <= lastDate; d++) {
      const dateKey = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(
        d
      ).padStart(2, "0")}`;
      days.push({ day: d, event: mergedEvents[dateKey] || null });
    }

    return days;
  };

  const openAddModal = () => {
    setSelectedDate(null);
    setNewEventText("");
    setIsModalOpen(true);
  };

  const saveEvent = () => {
    if (!newEventText.trim()) return;

    setExtraEvents(prev => ({
      ...prev,
      [selectedDate]: prev[selectedDate]
        ? [...prev[selectedDate], newEventText]
        : [newEventText]
    }));

    setNewEventText("");
    setIsModalOpen(false);
  };

  const monthNames = [
    "1월", "2월", "3월", "4월", "5월", "6월",
    "7월", "8월", "9월", "10월", "11월", "12월"
  ];

  return (
    <div className="vaccination-container">

      {/* 상단 버튼 */}
      <div className="top-buttons">
        <button className="edit-btn" onClick={openEditModal}>✏ 수정</button>
        <button className="add-btn" onClick={openAddModal}>＋ 추가</button>
      </div>

      <div className="calendar-header">
        <button onClick={prevMonth}>◀</button>
        <h2>
          {currentYear}년 {monthNames[currentMonth]}
        </h2>
        <button onClick={nextMonth}>▶</button>
      </div>

      <table className="calendar">
        <thead>
          <tr>
            <th className="sun">일</th>
            <th>월</th>
            <th>화</th>
            <th>수</th>
            <th>목</th>
            <th>금</th>
            <th className="sat">토</th>
          </tr>
        </thead>

        <tbody>
          {Array.from({ length: Math.ceil(getCalendarDays().length / 7) }).map((_, rowIndex) => (
            <tr key={rowIndex}>
              {getCalendarDays()
                .slice(rowIndex * 7, rowIndex * 7 + 7)
                .map((cell, index) => (
                  <td key={index} className="calendar-cell">
                    {cell.day && <div className="day-number">{cell.day}</div>}
                    {cell.event &&
                      cell.event.map((ev, i) => (
                        <div key={i} className="event-tag">{ev}</div>
                      ))}
                  </td>
                ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* 모달 */}
      {isModalOpen && (
        <div className="modal-bg" onClick={() => setIsModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>일정 추가</h3>

            <label>날짜 선택</label>
            <input
              type="date"
              value={selectedDate || ""}
              onChange={(e) => setSelectedDate(e.target.value)}
            />

            <label>이름 입력</label>
            <input
              type="text"
              placeholder="예: 종합백신"
              value={newEventText}
              onChange={(e) => setNewEventText(e.target.value)}
            />

            <button className="save-btn" onClick={saveEvent}>저장</button>
            <button className="close-btn red" onClick={() => setIsModalOpen(false)}>
              닫기
            </button>
          </div>
        </div>
      )}
      {isEditModalOpen && (
        <div className="modal-bg" onClick={() => setIsEditModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>등록된 일정</h3>

            {Object.keys(extraEvents).length === 0 && <p>등록된 추가 일정이 없습니다.</p>}

            {Object.entries(extraEvents).map(([date, list], idx) => (
              <div key={idx} className="event-edit-box">
                <strong>{date}</strong>
                {list.map((item, i) => (
                  <div key={i} className="edit-item">
                    <input
                      value={list[i]}
                      onChange={(e) => {
                        const newText = e.target.value;
                        setExtraEvents(prev => {
                          const updated = [...prev[date]];
                          updated[i] = newText;
                          return { ...prev, [date]: updated };
                        });
                      }}
                    />
                    <button
                      className="del-btn"
                      onClick={() => {
                        setExtraEvents(prev => {
                          const updated = prev[date].filter((_, x) => x !== i);
                          if (updated.length === 0) {
                            const copy = { ...prev };
                            delete copy[date];
                            return copy;
                          }
                          return { ...prev, [date]: updated };
                        });
                      }}
                    >
                      삭제
                    </button>
                  </div>
                ))}
              </div>
            ))}

            <button className="close-btn red" onClick={() => setIsEditModalOpen(false)}>
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
