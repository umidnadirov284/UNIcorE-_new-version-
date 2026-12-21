// UNIcorE — расписание 2-курс, 5-триместр, 2026-2027 о.ж.
// Группа: ҚМБ-25-01 (6B11104 — Қонақ үй және мейрамхана бизнесі)
// Источник: PDF с университетского портала (стр. 16, правая колонка)
//
// week: 'all'  — каждую неделю
//       'odd'  — тақ апта (нечётная)
//       'even' — жұп апта (чётная)
//
// kind: 'core'  — основной предмет
//       'minor' — MINOR (у вас выбран только «Бизнес-аналитика» в четверг утром)

export type WeekParity = 'all' | 'odd' | 'even';
export type LessonKind = 'core' | 'minor';

export interface Lesson {
  id: string;
  day: 1 | 2 | 3 | 4 | 5 | 6; // 1 = Пн ... 5 = Пт, 6 = Сб
  start: string;
  end: string;
  subject: string;
  teacher: string;
  room: string;
  kind: LessonKind;
  week: WeekParity;
  note?: string;
}

export const GROUP = 'ҚМБ-25-01';

export const lessons: Lesson[] = [
  // ───────── Понедельник (Дүйсенбі) ─────────
  {
    id: 'mon-1',
    day: 1,
    start: '08:30',
    end: '11:20',
    subject: 'Тауартану және тамақ өнімдерін сұрыптау',
    teacher: 'Оқ. Жақсыбек А.',
    room: 'Р-108',
    kind: 'core',
    week: 'all',
  },
  {
    id: 'mon-2',
    day: 1,
    start: '11:30',
    end: '12:20',
    subject: 'Тауартану және тамақ өнімдерін сұрыптау',
    teacher: 'Оқ. Жақсыбек А.',
    room: 'Р-108',
    kind: 'core',
    week: 'odd',
  },
  {
    id: 'mon-3',
    day: 1,
    start: '11:30',
    end: '12:20',
    subject: 'Мейрамхана және қонақ үй бизнесінің менеджменті',
    teacher: 'Қауымдастыр.проф. Маханбетова У.',
    room: 'Р-207',
    kind: 'core',
    week: 'even',
  },
  {
    id: 'mon-4',
    day: 1,
    start: '12:30',
    end: '15:20',
    subject: 'Мейрамхана және қонақ үй бизнесінің менеджменті',
    teacher: 'Қауымдастыр.проф. Маханбетова У.',
    room: 'Р-207',
    kind: 'core',
    week: 'all',
  },

  // ───────── Вторник (Сейсенбі) ─────────
  {
    id: 'tue-1',
    day: 2,
    start: '10:30',
    end: '12:20',
    subject: 'Ясауи мұрасы және Түркістан',
    teacher: 'Қауымдастыр.проф. Абдрасилов Т.',
    room: 'Р-105',
    kind: 'core',
    week: 'all',
  },
  // ───────── Среда (Сәрсенбі) ─────────
  {
    id: 'wed-2',
    day: 3,
    start: '13:30',
    end: '14:20',
    subject: 'Қазақ тағамдарын дайындау технологиясы',
    teacher: 'Оқ. Жақсыбек А.',
    room: 'Р-215',
    kind: 'core',
    week: 'even',
  },
  {
    id: 'wed-3',
    day: 3,
    start: '14:30',
    end: '16:20',
    subject: 'Қазақ тағамдарын дайындау технологиясы',
    teacher: 'Оқ. Жақсыбек А.',
    room: 'Р-215',
    kind: 'core',
    week: 'all',
  },
  {
    id: 'wed-4',
    day: 3,
    start: '16:30',
    end: '17:20',
    subject: 'Қазақ тағамдарын дайындау технологиясы',
    teacher: 'Оқ. Жақсыбек А.',
    room: 'Р-215',
    kind: 'core',
    week: 'all',
  },

  // ───────── Четверг (Бейсенбі) ─────────
  {
    id: 'thu-1',
    day: 4,
    start: '08:30',
    end: '12:20',
    subject: 'MINOR — Бизнес-аналитика (Туризм және HoReCa-дағы клиенттік тәжірибе және маркетинг аналитикасы)',
    teacher: 'Қауымдастыр.проф. Изатуллаева Б.',
    room: 'Р-303',
    kind: 'minor',
    week: 'odd',
  },
  {
    id: 'thu-2',
    day: 4,
    start: '08:30',
    end: '11:20',
    subject: 'MINOR — Бизнес-аналитика (Туризм және HoReCa-дағы клиенттік тәжірибе және маркетинг аналитикасы)',
    teacher: 'Қауымдастыр.проф. Изатуллаева Б.',
    room: 'Р-303',
    kind: 'minor',
    week: 'even',
  },

  // ───────── Пятница (Жұма) ─────────
  {
    id: 'fri-3',
    day: 5,
    start: '11:30',
    end: '12:20',
    subject: 'Қонақжайлылық саласындағы маркетинг',
    teacher: 'Қауымдастыр.проф. Баймағанбетов С.',
    room: 'О.г. 219',
    kind: 'core',
    week: 'even',
  },
  {
    id: 'fri-4',
    day: 5,
    start: '12:30',
    end: '15:20',
    subject: 'Қонақжайлылық саласындағы маркетинг',
    teacher: 'Қауымдастыр.проф. Баймағанбетов С.',
    room: 'О.г. 219',
    kind: 'core',
    week: 'all',
  },
];

/** Пары на выбранный день недели (1 = Пн ... 6 = Сб), отсортированные по времени. */
export function getLessonsByDay(day: number, week: WeekParity = 'all'): Lesson[] {
  return lessons
    .filter((l) => l.day === day && (l.week === 'all' || week === 'all' || l.week === week))
    .sort((a, b) => a.start.localeCompare(b.start));
}
