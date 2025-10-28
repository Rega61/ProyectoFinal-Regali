🧩 Resumen del Proyecto Final – Simulador Interactivo en JavaScript

Título del proyecto:
📱 E-Commerce Simulado – AirFix LP Store

Descripción general:
El proyecto consiste en un simulador de tienda online desarrollado con HTML, CSS (SASS) y JavaScript, que reproduce el flujo completo de compra de un e-commerce: visualización del catálogo, filtrado, agregado de productos al carrito, cálculo automático del total y simulación del proceso de pago.

Los productos se cargan de forma asíncrona desde un archivo JSON, simulando una API o base de datos remota.
Toda la estructura del sitio (productos, carrito, formularios y mensajes) se genera dinámicamente mediante JavaScript, garantizando una experiencia interactiva, funcional y escalable.

⚙️ Lenguajes y tecnologías utilizadas
Tecnología	Uso principal
HTML5	Estructura semántica del sitio.
SASS / CSS3	Diseño y estilos del sitio (con variables, mixins y estructura modular).
JavaScript (ES6+)	Lógica de negocio, interactividad, manejo de eventos, render dinámico y almacenamiento local.
JSON	Simulación de datos remotos (catálogo de productos).
SweetAlert2 (librería JS)	Reemplazo de alert, prompt y confirm con modales visuales y responsivos.
LocalStorage (Web API)	Persistencia del carrito y datos del usuario entre sesiones.
Git + GitHub	Control de versiones y repositorio público del proyecto.
🧠 Principales funciones y módulos

1️⃣ api.js

fetchProducts() → Carga asíncrona del catálogo desde data/products.json.

Manejo de errores de red y retorno seguro de datos.

2️⃣ ui.js

renderProducts() → Genera dinámicamente las tarjetas de productos en el HTML.

renderCart() → Muestra el carrito y el resumen de compra.

renderCategories() → Llena los filtros según el contenido del JSON.

3️⃣ cart.js

Define la clase Cart con métodos:

add(product, qty) → Agrega o incrementa producto.

remove(productId) → Elimina producto del carrito.

updateQty(productId, qty) → Modifica cantidades.

subtotal(), tax(), total() → Calcula montos.

save() / load() → Guarda y recupera el carrito desde LocalStorage.

4️⃣ utils.js

formatCurrency() → Da formato local a precios.

loadProfile() / saveProfile() → Precarga y guarda datos del usuario en LocalStorage.

Funciones de validación y helpers generales.

5️⃣ bootstrap.js

Punto de entrada principal.

Inicializa el sitio, carga los productos, crea la instancia de Cart y registra todos los eventos de interacción (agregar al carrito, buscar, filtrar, ordenar, confirmar compra).

🧮 Flujo funcional simulado

El usuario ingresa al sitio y el sistema carga los productos desde products.json.

Puede buscar, filtrar y ordenar productos.

Al presionar “Agregar al carrito”, el artículo se guarda en LocalStorage.

El carrito muestra los totales actualizados (subtotal + IVA).

En el checkout, se precargan los datos del usuario (nombre, email, dirección).

Al confirmar, se muestra un mensaje con SweetAlert2 simulando la compra exitosa.

🚀 Características destacadas

100% funcional sin backend (simula servidor con JSON).

Código modular y escalable (cada módulo JS cumple una función específica).

Diseño responsive con SASS estructurado.

Persistencia local y flujo completo de compra simulado.

Cumple los criterios de evaluación de funcionalidad, interactividad, escalabilidad, integridad y legibilidad.



Readme.
El proyecto AirFix LP Store es un simulador de e-commerce desarrollado con HTML, SASS y JavaScript, que reproduce el flujo completo de una tienda online: carga de productos desde un archivo JSON, renderizado dinámico del catálogo, gestión del carrito de compras, cálculo automático de totales y simulación del proceso de compra con SweetAlert2.
El sistema emplea LocalStorage para persistir datos y una estructura modular en JavaScript que garantiza escalabilidad, interactividad y funcionalidad completa sin backend.
