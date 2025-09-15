// Helpers de persistência e dados iniciais
const STORAGE_KEY = 'livraria_acervo_v1';

const sampleBooks = [
  {id: 'b1', title: 'O Pequeno Príncipe', author: 'Antoine de Saint-Exupéry', price: 29.9, image: 'https://picsum.photos/seed/prince/400/600'},
  {id: 'b2', title: 'Dom Casmurro', author: 'Machado de Assis', price: 34.5, image: 'https://picsum.photos/seed/casmurro/400/600'},
  {id: 'b3', title: '1984', author: 'George Orwell', price: 39.0, image: 'https://picsum.photos/seed/1984/400/600'}
];

export const loadBooks = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if(!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleBooks));
    return sampleBooks;
  }
  try { return JSON.parse(raw); } catch(e){ localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleBooks)); return sampleBooks; }
}

export const saveBooks = (books) => localStorage.setItem(STORAGE_KEY, JSON.stringify(books));

export const generateId = () => 'b' + Math.random().toString(36).slice(2,9);
