// cart.js - Lógica del carrito de compras

import { formatCurrency } from './utils.js';

export class Cart {
  constructor() {
    this.items = this.load() || [];
  }

  /**
   * Agrega o incrementa un producto en el carrito, validando stock.
   * @param {object} product - Producto a agregar.
   * @param {number} qty - Cantidad (default 1).
   */
  add(product, qty = 1) {
    const existing = this.items.find(item => item.id === product.id);
    const totalQty = (existing ? existing.qty : 0) + qty;
    if (totalQty > product.stock) {
      throw new Error(`Stock insuficiente para ${product.nombre}. Disponible: ${product.stock}`);
    }
    if (existing) {
      existing.qty = totalQty;
    } else {
      this.items.push({ ...product, qty });
    }
    this.save();
  }

  /**
   * Remueve un producto del carrito.
   * @param {number} productId - ID del producto.
   */
  remove(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.save();
  }

  /**
   * Actualiza la cantidad de un producto, validando stock.
   * @param {number} productId - ID del producto.
   * @param {number} qty - Nueva cantidad.
   */
  updateQty(productId, qty) {
    const item = this.items.find(item => item.id === productId);
    if (item && qty > 0 && qty <= item.stock) {
      item.qty = qty;
    } else if (qty === 0) {
      this.remove(productId);
    } else {
      throw new Error(`Cantidad inválida para ${item.nombre}. Stock: ${item.stock}`);
    }
    this.save();
  }

  /**
   * Calcula el subtotal (sin IVA).
   * @returns {number} Subtotal.
   */
  subtotal() {
    return this.items.reduce((sum, item) => sum + (item.precio * item.qty), 0);
  }

  /**
   * Calcula el IVA (asumiendo 21%).
   * @returns {number} IVA.
   */
  tax() {
    return this.subtotal() * 0.21;
  }

  /**
   * Calcula el total (subtotal + IVA).
   * @returns {number} Total.
   */
  total() {
    return this.subtotal() + this.tax();
  }

  /**
   * Vacía el carrito.
   */
  clear() {
    this.items = [];
    this.save();
  }

  /**
   * Guarda el carrito en LocalStorage.
   */
  save() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  }

  /**
   * Carga el carrito desde LocalStorage.
   * @returns {Array} Items del carrito.
   */
  load() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
  }

  /**
   * Obtiene la cantidad total de items.
   * @returns {number} Cantidad total.
   */
  getItemCount() {
    return this.items.reduce((sum, item) => sum + item.qty, 0);
  }
}