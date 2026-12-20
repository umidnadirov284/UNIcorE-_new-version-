function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h1 className="logo">UNIcorE</h1>
        <p className="subtitle">Student Platform</p>

        <nav>
          <a className="active">Главная</a>
          <a>Расписание</a>
          <a>Оценки</a>
          <a>Успеваемость</a>
          <a>Учебные материалы</a>
          <a>Информация о вузе</a>
          <a>Уведомления</a>
          <a>Помощь студенту</a>
        </nav>

        <div className="sidebar-bottom">
          <a>Профиль</a>
          <a>Настройки</a>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>Главная</h2>
            <p>Добро пожаловать в UNIcorE</p>
          </div>
          <div className="user-profile">Студент</div>
        </header>

        <section className="welcome">
          <h2>Твоя учёба — под контролем.</h2>
          <p>Все важные инструменты университета в одном месте.</p>
        </section>

        <section className="dashboard-grid">
          <div className="dashboard-card">
            <span>Расписание</span>
            <h3>Мои занятия</h3>
            <p>Просмотр учебного расписания</p>
          </div>

          <div className="dashboard-card">
            <span>Успеваемость</span>
            <h3>Мой GPA</h3>
            <p>Контроль академического прогресса</p>
          </div>

          <div className="dashboard-card">
            <span>Оценки</span>
            <h3>Мои результаты</h3>
            <p>Оценки и академическая задолженность</p>
          </div>

          <div className="dashboard-card">
            <span>Помощник</span>
            <h3>UniCore Helper</h3>
            <p>Поддержка в учёбе и организации дел</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
