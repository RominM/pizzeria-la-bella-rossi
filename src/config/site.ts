export const site = {
  name: 'Antoine',
  fullName: 'Antoine Rossi — La Bella Rossi',
  url: 'https://labella-rossi.fr',
  title: 'Pizzeria Napolitaine à Béziers | La Bella Rossi',
  description: 'La Bella Rossi, pizzeria artisanale à Béziers. Pizzas napolitaines au feu de bois, pâtes fraîches maison. Sur place, terrasse et livraison à domicile.',

  address: {
    locality: 'Béziers',
    region: 'Hérault',
    postalCode: '34500',
    country: 'FR'
  },

  areaServed: [
    { type: 'City', name: 'Béziers' },
    { type: 'City', name: 'Villeneuve-lès-Béziers' },
    { type: 'City', name: 'Sérignan' },
    { type: 'City', name: 'Valras-Plage' },
    { type: 'AdministrativeArea', name: 'Hérault' },
  ],

  priceRange: '€€',

  openingHours: [
    { days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '11:30', closes: '14:00' },
    { days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '18:30', closes: '22:30' }
  ],

  sections: ['hero', 'menu', 'gallery', 'reservation', 'contact'],

  design: {
    accent: '#C0392B',
    accentDark: '#9B2D22',
    accentBg: '#FAF0EF',
    secondary: '#2E7D4F',
    secondaryBg: '#EBF5EE',
    bg: '#FAF6F1',
    text: '#1A1210',
    textMuted: '#6B5550',
    font: '',
    style: 'chaleureux napolitain artisanal',
    notes: 'Ambiance Naples de quartier — chaud, artisanal, appétissant. Matières brutes : bois, brique, marbre. Rouge tomate non agressif + beige crème + vert basilic. Pas de fond rouge criard type pizzeria industrielle. Four à bois à mettre en avant visuellement.',
  }
}
