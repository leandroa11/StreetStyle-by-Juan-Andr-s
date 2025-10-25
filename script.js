const productos = [
  { id: 1, nombre: "Hoodie 'Black Street'", categoria: "Hoodies", precio: 120000, imagen: "https://ototo.us/cdn/shop/files/8AF5A74A-099E-476D-B7BA-FA8C2805A815.jpg?v=1699285524" },
  { id: 2, nombre: "Hoodie 'Retro Gray'", categoria: "Hoodies", precio: 115000, imagen: "https://www.youngwar.com/cdn/shop/files/LightGreyVintageHoodieproductshot_1024x1024@2x.png?v=1706224190" },
  { id: 3, nombre: "Gorra 'NYC Flat'", categoria: "Gorras", precio: 75000, imagen: "https://static.caphunters.lv/13518-large_default/gorra-plana-piedra-ajustada-59fifty-essential-de-new-york-yankees-mlb-de-new-era.webp" },
  { id: 4, nombre: "Gorra 'Classic White'", categoria: "Gorras", precio: 70000, imagen: "https://www.hurlintongco.com/wp-content/uploads/5-6.webp" },
  { id: 5, nombre: "Buso Oversize 'Storm'", categoria: "Busos oversize", precio: 95000, imagen: "https://acdn-us.mitiendanube.com/stores/004/414/333/products/268ab3d2-6188-4437-99b6-f7af65570a9a-7a0b1f51903a7228ca17503493780548-480-0.jpg" },
  { id: 6, nombre: "Buso Oversize 'Skyline'", categoria: "Busos oversize", precio: 99000, imagen: "https://http2.mlstatic.com/D_720337-MLA84504224327_052025-O.jpg" }
];

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contenedorProductos = document.getElementById("productos");
const listaCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total");
const paypalContainer = document.getElementById("paypal-button-container");

function renderProductos(lista) {
  contenedorProductos.innerHTML = "";
  lista.forEach(prod => {
    const div = document.createElement("div");
    div.className = "producto";
    div.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}">
      <h3>${prod.nombre}</h3>
      <p>${Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(prod.precio)}</p>
      <button onclick="agregarAlCarrito(${prod.id})">Agregar al carrito</button>
    `;
    contenedorProductos.appendChild(div);
  });
}

function filtrarCategoria(categoria) {
  if (categoria === "todos") renderProductos(productos);
  else renderProductos(productos.filter(p => p.categoria === categoria));
}

function agregarAlCarrito(id) {
  const prod = productos.find(p => p.id === id);
  const item = carrito.find(p => p.id === id);
  if (item) item.cantidad++;
  else carrito.push({ ...prod, cantidad: 1 });
  guardarCarrito();
  actualizarCarrito();
}

function actualizarCarrito() {
  listaCarrito.innerHTML = "";
  let total = 0;

  carrito.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.nombre} x${item.cantidad} - ${Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(item.precio * item.cantidad)}`;
    listaCarrito.appendChild(li);
    total += item.precio * item.cantidad;
  });

  totalCarrito.textContent = Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(total);
  localStorage.setItem("carrito", JSON.stringify(carrito));

  paypalContainer.style.display = total > 0 ? "block" : "none";

  if (total > 0) {
    paypal.Buttons({
      createOrder: (data, actions) => {
        return actions.order.create({
          purchase_units: [{ amount: { value: (total / 4000).toFixed(2) } }]
        });
      },
      onApprove: () => {
        alert("🎉 ¡Gracias por tu compra en StreetStyle!");
        carrito = [];
        guardarCarrito();
        actualizarCarrito();
      }
    }).render("#paypal-button-container");
  }
}

function vaciarCarrito() {
  if (confirm("¿Deseas vaciar el carrito?")) {
    carrito = [];
    guardarCarrito();
    actualizarCarrito();
  }
}

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

renderProductos(productos);
actualizarCarrito();
