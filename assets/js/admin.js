import { loadBooks, saveBooks, generateId } from './data.js';
import { formatPrice } from './app.js';

const state = {books: loadBooks()};

const $ = (sel, root=document) => root.querySelector(sel);

// Render lista de livros na admin
export const renderAdminList = (container) => {
  container.innerHTML = '';
  state.books.forEach(b => {
    const row = document.createElement('div'); row.className='card mt-8';
    row.innerHTML = `
      <div class="card-body">
        <div style="display:flex;align-items:center;gap:12px">
          <img src="${b.image}" alt="capa" style="width:64px;height:90px;object-fit:cover;border-radius:6px">
          <div style="flex:1">
            <div class="card-title">${b.title}</div>
            <div class="card-sub small">${b.author} • ${formatPrice(b.price)}</div>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-ghost" data-act="edit" data-id="${b.id}">Editar</button>
            <button class="btn btn-danger" data-act="delete" data-id="${b.id}">Deletar</button>
          </div>
        </div>
      </div>
    `;
    container.appendChild(row);
  });
}

// Add new book
export const addBook = (book) => {
  book.id = generateId();
  state.books.push(book);
  saveBooks(state.books);
}

export const updateBook = (id, payload) => {
  const idx = state.books.findIndex(b => b.id === id);
  if(idx === -1) return false;
  state.books[idx] = {...state.books[idx], ...payload};
  saveBooks(state.books);
  return true;
}

export const deleteBook = (id) => {
  state.books = state.books.filter(b => b.id !== id);
  saveBooks(state.books);
}

export const getBook = (id) => state.books.find(b => b.id === id);
