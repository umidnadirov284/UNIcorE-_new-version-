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
  const [scheduleFile, setScheduleFile] = useState<File | null>(null);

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
          <section className="welcome">
            <h2>Твоя учёба — под контролем.</h2>
            <p>Все важные инструменты университета в одном месте.</p>
          </section>
        ) : activePage === 'Расписание' ? (
          <section className="welcome">
            <h2>Моё расписание</h2>
            <p>Загрузи файл расписания, чтобы начать тестирование.</p>

            <label className="primary-button">
              Выбрать файл расписания
              <input
                type="file"
                accept=".pdf,.xlsx,.xls,.jpg,.jpeg,.png"
                hidden
                onChange={(event) => {
                  const file = event.target.files?.[0] ?? null;
                  setScheduleFile(file);
                }}
              />
            </label>

            {scheduleFile && (
              <p>Выбран файл: {scheduleFile.name}</p>
            )}
          </section>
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
