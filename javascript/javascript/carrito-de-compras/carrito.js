// Inicializar carrito desde localStorage o como array vacío
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Función para agregar producto al carrito
function agregarAlCarrito(nombre, precio) {
  const productoExistente = carrito.find(item => item.nombre === nombre);

  if (productoExistente) {
    productoExistente.cantidad += 1;
  } else {
    carrito.push({ nombre, precio, cantidad: 1 });
  }

  guardarCarrito();
  renderizarCarrito();
}

// Guardar carrito en localStorage
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Renderizar carrito en pantalla
function renderizarCarrito() {
  const contenedor = document.getElementById("carrito");
  contenedor.innerHTML = "";

  if (carrito.length === 0) {
    contenedor.innerHTML = "<p>El carrito está vacío.</p>";
    return;
  }

  let total = 0;

  carrito.forEach((item, index) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;

    const div = document.createElement("div");
    div.className = "carrito-item";
    div.innerHTML = `
      ${item.nombre} - $${item.precio} x ${item.cantidad} = $${subtotal}
      <button onclick="eliminarDelCarrito(${index})">Eliminar</button>
    `;
    contenedor.appendChild(div);
  });

  const totalDiv = document.createElement("div");
  totalDiv.innerHTML = `<strong>Total: $${total}</strong>`;
  contenedor.appendChild(totalDiv);
}

// Eliminar producto del carrito
function eliminarDelCarrito(index) {
  carrito.splice(index, 1); // Elimina el elemento del array
  guardarCarrito();
  renderizarCarrito();
}

// Mostrar carrito al cargar la página
renderizarCarrito();