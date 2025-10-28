ProyectoFinal-Regali/
├─ index.html
├─ about.html
├─ contact.html
├─ assets/
│  ├─ img/
│  └─ icons/
├─ css/
│  ├─ main.css        <-- compilado desde scss
│  └─ vendor/         <-- librerías CSS (SweetAlert2, Toastify CDN fallback)
├─ scss/
│  ├─ abstracts/_variables.scss
│  ├─ abstracts/_mixins.scss
│  ├─ base/_reset.scss
│  ├─ base/_base.scss
│  ├─ layout/_header.scss
│  ├─ layout/_footer.scss
│  ├─ components/_card.scss
│  ├─ components/_buttons.scss
│  ├─ pages/_home.scss
│  └─ main.scss
├─ js/
│  ├─ api.js          <-- carga JSON / fetch wrappers
│  ├─ ui.js           <-- render del DOM (product cards, carrito)
│  ├─ cart.js         <-- lógica del carrito (objeto Cart con métodos)
│  ├─ bootstrap.js    <-- inicialización (event listeners)
│  └─ utils.js        <-- utilidades (formatos, validaciones)
├─ data/
│  └─ products.json
├─ README.md
└─ LICENSE
