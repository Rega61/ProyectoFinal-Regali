// api.js - Manejo de API simulada (carga de productos desde JSON)

/**
 * Carga productos desde un archivo JSON.
 * @returns {Promise<Array>} Lista de productos.
 */
export async function fetchProducts() {
  try {
    const response = await fetch('data/products.json');
    if (!response.ok) throw new Error('Error al cargar productos');
    const data = await response.json();
    return data.products || [];
  } catch (error) {
    console.error('Error en fetchProducts:', error);
    throw error; // Re-lanza para manejo en bootstrap.js
  }
}