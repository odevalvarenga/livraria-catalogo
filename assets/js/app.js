import { loadBooks } from './data.js';

const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

export const formatPrice = (p) => Number(p).toLocaleString('pt-BR', {style:'currency', currency:'BRL'});

export const renderCatalog = (container) => {
  const books = loadBooks();
  container.innerHTML = '';
  books.forEach(book => {
    const col = document.createElement('div'); col.className='col col-3';
    col.innerHTML = `
      <div class="card book-card">
        <img class="card-media" src="${book.image}" alt="${book.title} - capa" />
        <div class="card-body">
          <div class="card-title">${book.title}</div>
          <div class="card-sub">${book.author}</div>
          <div class="card-row mt-8">
            <div class="price">${formatPrice(book.price)}</div>
            <button class="btn btn-ghost small" data-id="${book.id}" aria-label="Ver detalhes">Detalhes</button>
          </div>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}
