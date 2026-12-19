export type Service = { id: string; name: string; note: string; minutes: number; price: number; img: string }
export type Barber = { id: string; name: string; role: string; years: number; img: string; alt: string }

export const services: Service[] = [
  { id: 'cut', name: "Men's haircut", note: 'Consultation, wash, scissor or clipper cut, hot towel and style.', minutes: 45, price: 45, img: 's1' },
  { id: 'beard', name: 'Beard trim', note: 'Shape, line-up with a straight razor, beard oil.', minutes: 30, price: 30, img: 's2' },
  { id: 'combo', name: 'Hair & beard', note: 'The full haircut and beard trim in one sitting.', minutes: 75, price: 70, img: 's3' },
  { id: 'shave', name: 'Classic shave', note: 'Three hot towels, lather, straight razor, cold finish.', minutes: 40, price: 40, img: 's4' },
  { id: 'buzz', name: 'Buzz cut', note: 'One length all over, clean neckline and edges.', minutes: 20, price: 25, img: 's5' },
]

export const barbers: Barber[] = [
  { id: 'marco', name: 'Marco Vale', role: 'Founder, scissor work', years: 16, img: 'm1', alt: 'Portrait of Marco Vale in a dark knit sweater' },
  { id: 'dre', name: 'Andre Cole', role: 'Fades & textured hair', years: 9, img: 'm2', alt: 'Andre Cole cutting a client’s curly hair with clippers' },
  { id: 'luka', name: 'Luka Brandt', role: 'Classic cuts & styling', years: 7, img: 'm3', alt: 'Luka Brandt finishing a cut with hair spray' },
  { id: 'sam', name: 'Sam Okafor', role: 'Beards & straight razor', years: 11, img: 'm4', alt: 'Sam Okafor trimming a client’s hair at the chair' },
]
