export type Service = { id: string; name: string; note: string; minutes: number; price: number; img: string }
export type Barber = { id: string; name: string; to: string; role: string; years: number; img: string; alt: string }

export const services: Service[] = [
  { id: 'cut', name: 'Мужская стрижка', note: 'Консультация, мытьё, стрижка ножницами или машинкой, горячее полотенце, укладка.', minutes: 45, price: 2200, img: 's1' },
  { id: 'beard', name: 'Борода', note: 'Форма, окантовка опасной бритвой, масло для бороды.', minutes: 30, price: 1400, img: 's2' },
  { id: 'combo', name: 'Стрижка и борода', note: 'Полная стрижка и оформление бороды за один визит.', minutes: 75, price: 3300, img: 's3' },
  { id: 'shave', name: 'Королевское бритьё', note: 'Три горячих полотенца, пена, опасная бритва, холодный компресс.', minutes: 40, price: 1900, img: 's4' },
  { id: 'buzz', name: 'Под машинку', note: 'Одна длина по всей голове, чистая окантовка.', minutes: 20, price: 1100, img: 's5' },
]

export const barbers: Barber[] = [
  { id: 'marco', name: 'Марк Валеев', to: 'Марку', role: 'Основатель, работа ножницами', years: 16, img: 'm1', alt: 'Портрет Марка Валеева в тёмном свитере' },
  { id: 'dre', name: 'Андрей Коваль', to: 'Андрею', role: 'Фейды и кудрявые волосы', years: 9, img: 'm2', alt: 'Андрей Коваль стрижёт кудрявого клиента машинкой' },
  { id: 'luka', name: 'Лука Брандт', to: 'Луке', role: 'Классика и укладка', years: 7, img: 'm3', alt: 'Лука Брандт заканчивает стрижку укладкой' },
  { id: 'sam', name: 'Семён Орлов', to: 'Семёну', role: 'Бороды и опасная бритва', years: 11, img: 'm4', alt: 'Семён Орлов стрижёт клиента в кресле' },
]
