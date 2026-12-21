
import { useMemo, useState } from 'react';
import { GROUP, getLessonsByDay, type WeekParity } from './schedule';
import './styles.css';

type Page =
  | 'Главная'
  | 'Расписание'
  | 'Оценки'
  | 'Успеваемость'
  | 'Материалы'
  | 'Информация';

const days = [
  { id: 1, name: 'Понедельник', short: 'Пн' },
  { id: 2, name: 'Вторник', short: 'Вт' },
  { id: 3, name: 'Среда', short: 'Ср' },
  { id: 4, name: 'Четверг', short: 'Чт' },
  { id: 5, name: 'Пятница', short: 'Пт' },
  { id: 6, name: 'Суббота', short: 'Сб' },
];

const menuItems: Page[] = [
  'Главная',
  'Расписание',
  'Оценки',
  'Успеваемость',
  'Материалы',
  'Информация',
];

function App() {
  const [activePage, setActivePage] = useState<Page>('Главная');
  const [selectedDay, setSelectedDay] = useState(1);
  const [week, setWeek] = useState<WeekParity>('odd');

  const currentLessons = useMemo(
    () => getLessonsByDay(selectedDay, week),
    [selectedDay, week]
  );

  const navigate = (page: Page) => {
    setActivePage(page);
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">U</div>
          <div>
            <h1>UNIcorE</h1>
            <span>Student Platform</span>
          </div>
        </div>

        <div className="university-label">
          IUTH · {GROUP}
        </div>

        <nav className="navigation">
          {menuItems.map((item) => (
            <button
              key={item}
              className={`nav-item ${activePage === item ? 'active' : ''}`}
              onClick={() => navigate(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span>UNIcorE Beta 0.0.6</span>
          <span>Student workspace</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="topbar-label">IUTH · STUDENT SPACE</span>
            <h2>{activePage}</h2>
          </div>
          <div className="profile-avatar">U</div>
        </header>

        {activePage === 'Главная' && (
          <section className="page-content">
            <div className="welcome-card">
              <span className="eyebrow">STUDENT DASHBOARD</span>
              <h2>Добро пожаловать в UNIcorE</h2>
              <p>
                Твоя университетская жизнь — в одном пространстве.
              </p>
              <button
                className="primary-button"
                onClick={() => navigate('Расписание')}
              >
                Открыть расписание
              </button>
            </div>

            <div className="section-heading">
              <h3>Моё пространство</h3>
              <span>Основные разделы</span>
            </div>

            <div className="dashboard-grid">
              {[
                ['Расписание', 'Учебные занятия и аудитории'],
                ['Оценки', 'Результаты обучения'],
                ['Успеваемость', 'GPA и академический прогресс'],
                ['Материалы', 'Учебные ресурсы'],
              ].map(([title, description]) => (
                <button
                  className="dashboard-card"
                  key={title}
                  onClick={() => navigate(title as Page)}
                >
                  <span className="card-arrow">↗</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </button>
              ))}
            </div>

            <div className="info-strip">
              <div>
                <span>Университет</span>
                <strong>IUTH</strong>
              </div>
              <div>
                <span>Группа</span>
                <strong>{GROUP}</strong>
              </div>
              <div>
                <span>Учебный год</span>
                <strong>2026–2027</strong>
              </div>
            </div>
          </section>
        )}

        {activePage === 'Расписание' && (
          <section className="page-content">
            <div className="schedule-heading">
              <div>
                <span className="eyebrow">ACADEMIC PLANNER</span>
                <h2>Моё расписание</h2>
                <p>{GROUP} · 2 курс · 5 триместр</p>
              </div>
              <span className="beta-tag">BETA</span>
            </div>

            <div className="week-selector">
              <button
                className={week === 'odd' ? 'selected' : ''}
                onClick={() => setWeek('odd')}
              >
                Тақ апта
                <small>Нечётная</small>
              </button>
              <button
                className={week === 'even' ? 'selected' : ''}
                onClick={() => setWeek('even')}
              >
                Жұп апта
                <small>Чётная</small>
              </button>
            </div>

            <div className="day-selector">
              {days.map((day) => (
                <button
                  key={day.id}
                  className={selectedDay === day.id ? 'selected' : ''}
                  onClick={() => setSelectedDay(day.id)}
                >
                  {day.short}
                </button>
              ))}
            </div>

            <div className="schedule-date">
              <h3>{days.find((day) => day.id === selectedDay)?.name}</h3>
              <span>
                {currentLessons.length} учебных блоков
              </span>
            </div>

            <div className="lesson-list">
              {currentLessons.length > 0 ? (
                currentLessons.map((lesson) => (
                  <article className="lesson-card" key={lesson.id}>
                    <div className="lesson-time">
                      <strong>{lesson.start}</strong>
                      <span>{lesson.end}</span>
                    </div>

                    <div className="lesson-details">
                      <div className="lesson-tags">
                        <span className="lesson-kind">
                          {lesson.kind === 'minor' ? 'MINOR' : 'ОСНОВНОЙ'}
                        </span>
                        {lesson.week !== 'all' && (
                          <span className="week-tag">
                            {lesson.week === 'odd' ? 'Тақ апта' : 'Жұп апта'}
                          </span>
                        )}
                      </div>
                      <h3>{lesson.subject}</h3>
                      <p>{lesson.teacher}</p>
                      <span className="lesson-room">
                        Аудитория: {lesson.room}
                      </span>
                    </div>
                  </article>
                ))
              ) : (
                <div className="empty-state">
                  <h3>Занятий нет</h3>
                  <p>На выбранный день занятий не предусмотрено.</p>
                </div>
              )}
            </div>

            <p className="schedule-note">
              Расписание Beta 0.0.6. Данные могут уточняться
              по информации университета.
            </p>
          </section>
        )}

        {activePage === 'Оценки' && (
          <section className="page-content">
            <div className="placeholder-card">
              <span className="eyebrow">ACADEMIC RESULTS</span>
              <h2>Оценки</h2>
              <p>Раздел подготовлен для будущего подключения оценок.</p>
            </div>
          </section>
        )}

        {activePage === 'Успеваемость' && (
          <section className="page-content">
            <div className="placeholder-card">
              <span className="eyebrow">ACADEMIC PROGRESS</span>
              <h2>Успеваемость</h2>
              <p>Здесь будут GPA, кредиты и академический статус.</p>
            </div>
          </section>
        )}

        {activePage === 'Материалы' && (
          <section className="page-content">
            <div className="placeholder-card">
              <span className="eyebrow">LEARNING MATERIALS</span>
              <h2>Учебные материалы</h2>
              <p>В будущем здесь появятся файлы и ресурсы дисциплин.</p>
            </div>
          </section>
        )}

        {activePage === 'Информация' && (
          <section className="page-content">
            <div className="placeholder-card">
              <span className="eyebrow">UNIVERSITY INFORMATION</span>
              <h2>Информация</h2>
              <p>
                Халықаралық туризм және меймандостық университеті.
              </p>
              <p>Группа: {GROUP}</p>
            </div>
          </section>
        )}

        <footer className="app-footer">
          UNIcorE · Universal Core of Education
        </footer>
      </main>
    </div>
  );
}

export default App;
