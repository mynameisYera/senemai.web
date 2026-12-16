export const TELEGRAM = 'https://t.me/senemai'
export const INSTAGRAM = 'https://www.instagram.com/senem.production/'

export const EASE = [0.22, 1, 0.36, 1]

export const NAV = [
  { href: '#services', label: 'Услуги' },
  { href: '#demo', label: 'Как это работает' },
  { href: '#process', label: 'Процесс' },
  { href: '#packages', label: 'Пакеты' },
  { href: '#contact', label: 'Контакты' },
]

export const MARQUEE = ['Логотип', 'Брендбук', 'ИИ-видео', 'Reels', 'Оформление Instagram', 'Сценарии', 'Озвучка']

export const SERVICES = [
  {
    num: '01',
    title: 'Брендинг',
    text: 'Айдентика, по которой вас узнают с первого взгляда.',
    items: ['Логотип', 'Брендбук', 'Оформление Instagram'],
    icon: 'brand',
  },
  {
    num: '02',
    title: 'ИИ-видео',
    text: 'Рекламные ролики для Reels, Stories и таргета без дорогих съёмок.',
    items: ['Сценарий и озвучка', 'Ролики и посты', 'Форматы под соцсети'],
    icon: 'video',
  },
  {
    num: '03',
    title: 'Бренд + Видео',
    text: 'Полный запуск вашего бизнеса в рекламе одним пакетом.',
    items: ['Всё из двух направлений', 'Видео в стиле брендбука'],
    icon: 'combo',
    tag: 'Выгода до 20%',
  },
]

export const STEPS = [
  { title: 'Бриф', text: 'Разбираемся в вашем бизнесе, аудитории и конкурентах.' },
  { title: 'Концепция', text: 'Предлагаем направления логотипа и идею ролика.' },
  { title: 'Производство', text: 'Делаем брендбук, затем видео в утверждённом стиле.' },
  { title: 'Сдача', text: 'Передаём все файлы и исходники, готовые к запуску.' },
]

export const PACKAGES = {
  brand: {
    label: 'Брендинг',
    note: 'Логотип, брендбук и оформление Instagram.',
    tiers: [
      { name: 'Лого', price: 150000 },
      { name: 'Бренд', price: 350000 },
      { name: 'Бренд Про', price: 500000 },
    ],
  },
  video: {
    label: 'ИИ-видео',
    note: 'Сценарий, озвучка, ролики и посты под соцсети.',
    tiers: [
      { name: 'Видео Мини', price: 150000 },
      { name: 'Видео Стандарт', price: 380000 },
      { name: 'Видео Макс', price: 600000 },
    ],
  },
  combo: {
    label: 'Бренд + Видео',
    note: 'Видео в стиле брендбука. В комбо дешевле, чем по отдельности.',
    badge: 'Выгода до 20%',
    tiers: [
      { name: 'Старт+', price: 420000 },
      { name: 'Бизнес', price: 600000 },
      { name: 'Премиум', price: 880000 },
    ],
  },
}

export const BRIEFS = [
  {
    id: 'coffee',
    label: 'Кофейня',
    prompt: 'Кофейня у дома. Тёплая атмосфера, для студентов и фрилансеров, хотим выделяться в Instagram.',
    name: 'Kúndiz',
    tagline: 'Кофе, который ждёт тебя',
    palette: ['#2B1A12', '#C8814A', '#F3E3CF', '#7A9E7E'],
    shape: 'circle',
  },
  {
    id: 'beauty',
    label: 'Салон красоты',
    prompt: 'Премиальный салон красоты. Минимализм, нежность, уверенность. Нужны Reels для таргета.',
    name: 'Aru Studio',
    tagline: 'Красота в деталях',
    palette: ['#1E1A24', '#E7B7C4', '#F6EEF0', '#B08D57'],
    shape: 'arch',
  },
  {
    id: 'fit',
    label: 'Фитнес-клуб',
    prompt: 'Фитнес-клуб нового поколения. Энергия, скорость, сообщество. Запуск рекламы через месяц.',
    name: 'PULSE',
    tagline: 'Двигайся громче',
    palette: ['#0B0F14', '#D7FF3A', '#F2F4F7', '#3A6BFF'],
    shape: 'hex',
  },
]

export const GEN_STEPS = [
  'Анализ бизнеса и аудитории',
  'Подбор палитры и шрифтов',
  'Генерация логотипа',
  'Сборка брендбука',
  'Рендер Reels 9:16',
]
