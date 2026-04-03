import React, { createContext, useContext, useEffect, useState } from "react";

const defaultPets = [
  {
    id: 1,
    name: "윤성탄",
    species: "강아지",
    breed: "닥스훈트",
    age: "10살",
    weight: "12kg",
    health: "매우 양호",
    status: "예방 완료",
    image: "/result_pets.png",
    lastVaccine: "2025-08-15",
    nextVaccine: "2025-10-20",
  },
  {
    id: 2,
    name: "대왕이",
    species: "고양이",
    breed: "홈숏헤어",
    age: "1살",
    weight: "4.2kg",
    health: "양호",
    status: "예방 중",
    image: "/result_pet.png",
    lastVaccine: "2025-09-10",
    nextVaccine: "2025-11-10",
  },
  {
    id: 3,
    name: "개구름",
    species: "강아지",
    breed: "포메라니안",
    age: "4살",
    weight: "4.3kg",
    health: "양호",
    status: "예방 예정",
    image: "/result_health.png",
    lastVaccine: "2025-09-20",
    nextVaccine: "2025-10-23",
  },
];

const PetsContext = createContext(null);

export function PetsProvider({ children }) {
  const [pets, setPets] = useState(() => {
    try {
      const stored = localStorage.getItem("petsData");
      return stored ? JSON.parse(stored) : defaultPets;
    } catch {
      return defaultPets;
    }
  });

  useEffect(() => {
    localStorage.setItem("petsData", JSON.stringify(pets));
  }, [pets]);

  const addPet = (pet) => {
    setPets((prev) => [...prev, { ...pet, id: Date.now() }]);
  };

  const updatePet = (id, patch) => {
    setPets((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const removePet = (id) => {
    setPets((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <PetsContext.Provider value={{ pets, addPet, updatePet, removePet }}>
      {children}
    </PetsContext.Provider>
  );
}

export function usePets() {
  const ctx = useContext(PetsContext);
  if (!ctx) {
    throw new Error("usePets must be used within PetsProvider");
  }
  return ctx;
}


