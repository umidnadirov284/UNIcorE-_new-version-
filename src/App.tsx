import { useState } from 'react';

const menuItems = [
  'Главная',
  'Расписание',
  'Оценки',
  'Успеваемость',
  'Учебные материалы',
  'Информация о вузе',
  'Уведомления',
  'Помощь студенту',
];

function App() {
  const [universitySelected, setUniversitySelected] = useState(false);
  const [activePage, setActivePage] = useState('Главная');

  if (!universitySelected) {
    return (
      <main className="onboarding">
        <div className="onboarding-content">
          <h1 className="logo">UNIcorE</h1>
          <p className="subtitle">Student Platform</p>

          <h2>Добро пожаловать!</h2>
          <p>Твоя учёба — под контролем.</p>

          <div className="university-card">
            <span>ВАШ УНИВЕРСИТЕТ</span>
            <h3>IUTH</h3>
            <p>
              Халықаралық туризм және
              меймандостық университеті
            </p>
            <span>Казахстан</span>
          </div>

          <button
            className="primary-button"
            onClick={() => setUniversitySelected(true)}
          >
            Продолжить
          </button>

          <p className="beta-label">UNIcorE Beta 0.0.6</p>
        </div>
      </main>
    );
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h1 className="logo">UNIcorE</h1>
        <p className="subtitle">Student Platform</p>

        <nav>
          {menuItems.map((item) => (
            <a
              key={item}
              className={activePage === item ? 'active' : ''}
              onClick={() => setActivePage(item)}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <a onClick={() => setActivePage('Профиль')}>Профиль</a>
          <a onClick={() => setActivePage('Настройки')}>Настройки</a>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>{activePage}</h2>
            <p>IUTH · UNIcorE</p>
          </div>
          <div className="user-profile">Студент</div>
        </header>

        {activePage === 'Главная' ? (
          <>
            <section className="welcome">
              <h2>Твоя учёба — под контролем.</h2>
              <p>
                Все важные инструменты университета в одном месте.
              </p>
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
          </>
        ) : (
          <section className="welcome">
            <h2>{activePage}</h2>
            <p>Этот раздел UNIcorE находится в разработке.</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
