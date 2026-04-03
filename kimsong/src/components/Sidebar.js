export default function Sidebar({ page, setPage }) {
  return (
    <aside className="sidebar">
      <div className="logo">
        <img src="/result_image.png" alt="logo 로고" className="logo-img" />
      </div>

      <nav className="nav">
        <div
          className={`icon home ${page === "dashboard" ? "active" : ""}`}
          onClick={() => setPage("dashboard")}
        >
          <img src="/result_home_2.png" alt="dashboard 로고" className="dashboard-img" />
        </div>

        <div
          className={`icon ${page === "pets" ? "active" : ""}`}
          onClick={() => setPage("pets")}
        >
          <img src="/result_pets.png" alt="pets 로고" className="pets-img" />
        </div>

        <div
          className={`icon ${page === "health" ? "active" : ""}`}
          onClick={() => setPage("health")}
        >
          <img src="/result_pet.png" alt="health 로고" className="health-img" />
        </div>

        <div
          className={`icon ${page === "vaccination" ? "active" : ""}`}
          onClick={() => setPage("vaccination")}
        >
          <img src="/result_health.png" alt="vaccination 로고" className="vaccination-img" />
        </div>

        <div
          className={`icon ${page === "emergency" ? "active" : ""}`}
          onClick={() => setPage("emergency")}
        >
          <img src="/result_heal.png" alt="emergency 로고" className="emergency-img" />
        </div>

        <div
          className={`icon profile ${page === "login" ? "active" : ""}`}
          onClick={() => setPage("login")}
        >
          <img src="/result_pro.png" alt="profil 로고" className="profil-img" />
        </div>
      </nav>
    </aside>
  );
}
