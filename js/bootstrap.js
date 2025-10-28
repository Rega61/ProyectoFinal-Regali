// bootstrap.js - Inicialización del sitio y manejo de eventos

import { fetchProducts } from './api.js';
import { Cart } from './cart.js';
import { renderProducts, renderCart, renderCategories, filterAndSortProducts } from './ui.js';
import { loadProfile, saveProfile, showError, showSuccess } from './utils.js';

let cart;
let allProducts = [];

// Inicialización
document.addEventListener('DOMContentLoaded', async () => {
  try {
    cart = new Cart();
    allProducts = await fetchProducts();
    renderCategories(allProducts);
    renderProducts(allProducts);
    renderCart(cart);

    // Precargar perfil en checkout (si existe)
    const profile = loadProfile();
    // Asumiendo campos en un futuro form de checkout
  } catch (error) {
    showError('Error al cargar productos. Intenta recargar la página.');
  }

  // Event listeners
  setupEventListeners();
});

function setupEventListeners() {
  // Agregar al carrito
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-add-cart')) {
      const productId = parseInt(e.target.dataset.id);
      const product = allProducts.find(p => p.id === productId);
      if (product) {
        try {
          cart.add(product);
          renderCart(cart);
          showSuccess('Producto agregado al carrito!');
        } catch (error) {
          showError(error.message);
        }
      }
    }
  });

  // Remover del carrito
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-remove')) {
      const productId = parseInt(e.target.dataset.id);
      cart.remove(productId);
      renderCart(cart);
    }
  });

  // Mostrar/ocultar carrito
  document.getElementById('btn-cart').addEventListener('click', () => {
    const modal = document.getElementById('cart-modal');
    modal.classList.toggle('hidden');
    modal.setAttribute('aria-hidden', modal.classList.contains('hidden') ? 'true' : 'false');
  });

  // Cerrar modal
  document.querySelector('.cart-modal__close').addEventListener('click', () => {
    document.getElementById('cart-modal').classList.add('hidden');
  });

  // Vaciar carrito
  document.getElementById('btn-clear').addEventListener('click', () => {
    cart.clear();
    renderCart(cart);
    showSuccess('Carrito vaciado.');
  });

  // Finalizar compra
  document.getElementById('btn-buy').addEventListener('click', () => {
    if (cart.items.length === 0) {
      showError('El carrito está vacío.');
      return;
    }
    // Simulación de checkout
    Swal.fire({
      title: 'Confirmar Compra',
      text: `Total: ${formatCurrency(cart.total())}. ¿Confirmar?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Sí, comprar',
    }).then((result) => {
      if (result.isConfirmed) {
        cart.clear();
        renderCart(cart);
        showSuccess('Compra realizada con éxito!');
      }
    });
  });

  // Filtros en tiempo real
  document.getElementById('search-input').addEventListener('input', () => {
    const filtered = filterAndSortProducts(allProducts);
    renderProducts(filtered);
  });
  document.getElementById('category-filter').addEventListener('change', () => {
    const filtered = filterAndSortProducts(allProducts);
    renderProducts(filtered);
  });
  document.getElementById('sort-filter').addEventListener('change', () => {
    const filtered = filterAndSortProducts(allProducts);
    renderProducts(filtered);
  });
}