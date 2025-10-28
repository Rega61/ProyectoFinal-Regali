// utils.js - Funciones utilitarias para formateo, validaciones y perfil

/**
 * Formatea un número como moneda local (ej. ARS para Argentina, ajusta si es USD).
 * @param {number} amount - Monto a formatear.
 * @returns {string} Monto formateado.
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(amount); // Cambié a ARS asumiendo pesos argentinos
}

/**
 * Valida un email básico.
 * @param {string} email - Email a validar.
 * @returns {boolean} True si es válido.
 */
export function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

/**
 * Carga el perfil del usuario desde LocalStorage.
 * @returns {object} Perfil con nombre, email, etc.
 */
export function loadProfile() {
  const profile = localStorage.getItem('userProfile');
  return profile ? JSON.parse(profile) : { nombre: '', email: '', direccion: '' };
}

/**
 * Guarda el perfil del usuario en LocalStorage.
 * @param {object} profile - Perfil a guardar.
 */
export function saveProfile(profile) {
  localStorage.setItem('userProfile', JSON.stringify(profile));
}

/**
 * Muestra un mensaje de error con SweetAlert2.
 * @param {string} message - Mensaje de error.
 */
export function showError(message) {
  Swal.fire({
    icon: 'error',
    title: 'Error',
    text: message,
  });
}

/**
 * Muestra un mensaje de éxito con SweetAlert2.
 * @param {string} message - Mensaje de éxito.
 */
export function showSuccess(message) {
  Swal.fire({
    icon: 'success',
    title: 'Éxito',
    text: message,
  });
}