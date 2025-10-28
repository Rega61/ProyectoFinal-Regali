// ui.js - Renderizado de UI (productos, carrito, filtros)

import { formatCurrency } from './utils.js';

/**
 * Renderiza las tarjetas de productos en el DOM.
 * @param {Array} products - Lista de productos.
 */
export function renderProducts(products) {
  const container = document.getElementById('product-container');
  container.innerHTML = '';
  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.imagen}" alt="${product.nombre}" class="product-image">
      <h3 class="product-title">${product.nombre}</h3>
      <p class="product-description">${product.descripcion}</p>
      <p class="product-price">${formatCurrency(product.precio)}</p>
      <p class="product-stock">Stock: ${product.stock}</p>
      <button class="btn-add-cart btn btn-primary" data-id="${product.id}" ${product.stock === 0 ? 'disabled' : ''}>Agregar al Carrito</button>
    `;
    container.appendChild(card);
  });
}

/**
 * Renderiza el carrito en el modal.
 * @param {Cart} cart - Instancia del carrito.
 */
export function renderCart(cart) {
  const itemsContainer = document.getElementById('cart-items');
  const totalElement = document.getElementById('cart-total');
  const countElement = document.getElementById('cart-count');

  itemsContainer.innerHTML = '';
  cart.items.forEach(item => {
    const itemDiv = document.createElement('div');
    itemDiv.setAttribute('role', 'listitem');
    itemDiv.innerHTML = `
      <p>${item.nombre} - ${formatCurrency(item.precio)} x ${item.qty} = ${formatCurrency(item.precio * item.qty)}</p>
      <button class="btn-remove" data-id="${item.id}">Remover</button>
    `;
    itemsContainer.appendChild(itemDiv);
  });

  totalElement.textContent = formatCurrency(cart.total());
  countElement.textContent = `${cart.getItemCount()} items`;
}

/**
 * Renderiza las opciones de filtro de categorías.
 * @param {Array} products - Lista de productos.
 */
export function renderCategories(products) {
  const select = document.getElementById('category-filter');
  const categorias = [...new Set(products.map(p => p.categoria))];
  select.innerHTML = '<option value="">Todas las categorías</option>';
  categorias.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    select.appendChild(option);
  });
}

/**
 * Filtra y ordena productos basado en inputs.
 * @param {Array} products - Lista original de productos.
 * @returns {Array} Productos filtrados/ordenados.
 */
export function filterAndSortProducts(products) {
  const search = document.getElementById('search-input').value.toLowerCase();
  const categoria = document.getElementById('category-filter').value;
  const sort = document.getElementById('sort-filter').value;

  let filtered = products.filter(p =>
    p.nombre.toLowerCase().includes(search) &&
    (categoria === '' || p.categoria === categoria)
  );

  if (sort === 'price-low') filtered.sort((a, b) => a.precio - b.precio);
  else if (sort === 'price-high') filtered.sort((a, b) => b.precio - a.precio);
  else filtered.sort((a, b) => a.nombre.localeCompare(b.nombre));

  return filtered;
}