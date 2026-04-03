import React, { useMemo, useState } from "react";
import "../App.css";
import { usePets } from "../context/PetsContext";

const emptyForm = {
  name: "",
  species: "강아지",
  breed: "",
  age: "",
  weight: "",
  image: "",
  imagePreview: "",
  lastVaccine: "",
  nextVaccine: "",
};

function Pets() {
  const { pets, addPet, updatePet, removePet } = usePets();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(() => ({ ...emptyForm }));

  const stripUnit = (value) => (value ? value.replace(/[^0-9.]/g, "") : "");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result,
        imagePreview: reader.result,
      }));
    };
    reader.readAsDataURL(file);
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setIsModalOpen(true);
  };

  const openEditModal = (pet) => {
    setEditingId(pet.id);
    setForm({
      name: pet.name || "",
      species: pet.species || "강아지",
      breed: pet.breed || "",
      age: stripUnit(pet.age),
      weight: stripUnit(pet.weight),
      image: pet.image || "",
      imagePreview: pet.image || "",
      lastVaccine: pet.lastVaccine || "",
      nextVaccine: pet.nextVaccine || "",
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    const payload = {
      name: form.name,
      species: form.species,
      breed: form.breed,
      age: form.age ? `${form.age.replace(/[^0-9.]/g, "")}살` : "",
      weight: form.weight ? `${form.weight.replace(/[^0-9.]/g, "")}kg` : "",
      lastVaccine: form.lastVaccine,
      nextVaccine: form.nextVaccine,
      image: form.image || form.imagePreview || "/result_image.png",
    };

    if (editingId) {
      const existing = pets.find((p) => p.id === editingId);
      updatePet(editingId, {
        ...payload,
        health: existing?.health || "양호",
        status: existing?.status || "예방 중",
      });
    } else {
      addPet({
        ...payload,
        health: "양호",
        status: "예방 중",
      });
    }

    setEditingId(null);
    setIsModalOpen(false);
    setForm({ ...emptyForm });
  };

  return (
    <div className="pets-page">
      <header className="pets-header">
        <div>
          <h2>PETLY</h2>
          <p>사랑하는 반려동물의 건강을 체계적으로 관리하고 모니터링하세요.</p>
        </div>
        <button className="pet-add-btn" onClick={openAddModal}>
          + 반려동물 추가
        </button>
      </header>

      <section className="pets-card-row">
        {pets.map((pet) => (
          <article key={pet.id} className="pet-card-large">
            <div className="pet-card-top">
              <div className="pet-thumb-wrap">
                <img src={pet.image || "/result_image.png"} alt={pet.name} className="pet-thumb" />
              </div>
              <div className="pet-main-info">
                <h3>{pet.name}</h3>
                <span className="pet-health-badge">{pet.health}</span>
                <p className="pet-sub">
                  종: {pet.species} · 품종: {pet.breed}
                </p>
                <p className="pet-sub">
                  나이: {pet.age} · 체중: {pet.weight}
                </p>
              </div>
            </div>

            <div className="pet-card-bottom">
              <div className="pet-vaccine-box">
                <div className="pet-vaccine-row">
                  <span className="pet-vaccine-icon">💉</span>
                  <div>
                    <span className="pet-vaccine-label">마지막 접종일</span>
                    <p className="pet-vaccine-date">{pet.lastVaccine}</p>
                  </div>
                </div>
                <div className="pet-vaccine-row">
                  <span className="pet-vaccine-icon">📅</span>
                  <div>
                    <span className="pet-vaccine-label">다음 접종 예정</span>
                    <p className="pet-vaccine-date">{pet.nextVaccine}</p>
                  </div>
                </div>
              </div>
              <div className="pet-card-actions">
                <button
                  className="pet-edit-btn"
                  type="button"
                  onClick={() => openEditModal(pet)}
                >
                  수정
                </button>
                <button
                  className="pet-remove-btn"
                  type="button"
                  onClick={() => {
                    if (window.confirm("이 반려동물을 목록에서 삭제할까요?")) {
                      removePet(pet.id);
                    }
                  }}
                >
                  삭제
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {isModalOpen && (
        <div className="modal-bg" onClick={() => setIsModalOpen(false)}>
          <div className="modal pets-modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editingId ? "반려동물 수정" : "반려동물 추가"}</h3>
            <form className="pets-form" onSubmit={handleSubmit}>
              <label>
                이름
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                종류
                <select name="species" value={form.species} onChange={handleChange}>
                  <option value="강아지">강아지</option>
                  <option value="고양이">고양이</option>
                </select>
              </label>
              <label>
                품종
                <input
                  name="breed"
                  value={form.breed}
                  onChange={handleChange}
                />
              </label>
              <label>
                나이
                <input
                  name="age"
                  placeholder="숫자만 입력"
                  value={form.age}
                  onChange={handleChange}
                />
              </label>
              <label>
                체중
                <input
                  name="weight"
                  placeholder="숫자만 입력"
                  value={form.weight}
                  onChange={handleChange}
                />
              </label>
              <div className="pets-upload">
                <p>사진 업로드</p>
                <div className="pets-upload-body">
                  {form.imagePreview || form.image ? (
                    <img
                      src={form.imagePreview || form.image}
                      alt="preview"
                      className="pets-upload-preview"
                    />
                  ) : (
                    <div className="pets-upload-placeholder">이미지 미선택</div>
                  )}
                  <label className="upload-btn">
                    이미지 선택
                    <input type="file" accept="image/*" onChange={handleFileChange} />
                  </label>
                </div>
              </div>
              <label>
                마지막 접종일
                <input
                  type="date"
                  name="lastVaccine"
                  value={form.lastVaccine}
                  onChange={handleChange}
                />
              </label>
              <label>
                다음 접종 예정일
                <input
                  type="date"
                  name="nextVaccine"
                  value={form.nextVaccine}
                  onChange={handleChange}
                />
              </label>

              <div className="pets-form-buttons">
                <button type="submit" className="save-btn">
                  저장
                </button>
                <button
                  type="button"
                  className="close-btn red"
                  onClick={() => setIsModalOpen(false)}
                >
                  닫기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Pets;
