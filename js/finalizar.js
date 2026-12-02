/* ============================================================
   PAGINA DE FINALIZAR COMPRA
   Muestra lo que hay en el carrito, el total, y permite comprar.
   ============================================================ */

function mostrarCarrito() {
  const carrito = obtenerCarrito();
  const lista = document.getElementById("lista-carrito");
  const total = document.getElementById("total-carrito");

  if (carrito.length === 0) {
    lista.innerHTML = `<p class="carrito-vacio">Tu carrito está vacío. <a href="index.html">Ver productos</a></p>`;
    total.textContent = formatearPrecio(0);
    return;
  }

  lista.innerHTML = "";

  for (let i = 0; i < carrito.length; i++) {
    const item = carrito[i];

    lista.innerHTML += `
      <div class="item-carrito">
        <span class="item-nombre">${item.nombre}</span>
        <div class="controles-cantidad">
          <button type="button" onclick="editarCantidadYMostrar(${item.id}, -1)" aria-label="Restar unidad">-</button>
          <span>${item.cantidad}</span>
          <button type="button" onclick="editarCantidadYMostrar(${item.id}, 1)" aria-label="Sumar unidad">+</button>
        </div>
        <span class="item-precio">${formatearPrecio(item.precio * item.cantidad)}</span>
        <button type="button" onclick="quitarYMostrar(${item.id})" title="Quitar" aria-label="Eliminar producto">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;
  }

  total.textContent = formatearPrecio(calcularTotal());
}

function quitarYMostrar(id) {
  eliminarProducto(id);
  mostrarCarrito();
}

function editarCantidadYMostrar(id, delta) {
  cambiarCantidad(id, delta);
  mostrarCarrito();
}

function finalizarCompra() {
  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (obtenerCarrito().length === 0) {
    Swal.fire({
      icon: "warning",
      title: "Carrito vacío",
      text: "No hay productos en el carrito."
    });
    return;
  }

  if (nombre.length < 2) {
    Swal.fire({
      icon: "error",
      title: "Nombre inválido",
      text: "Ingresá tu nombre completo."
    });
    return;
  }

  if (!emailValido) {
    Swal.fire({
      icon: "error",
      title: "Correo inválido",
      text: "Ingresá un correo electrónico válido (ej: ana@mail.com)."
    });
    return;
  }

  const total = calcularTotal();
  vaciarCarrito();

  Swal.fire({
    icon: "success",
    title: "¡Gracias por tu compra, " + nombre + "!",
    text: "Total pagado: " + formatearPrecio(total),
    confirmButtonText: "Volver a la tienda",
    confirmButtonColor: "#d4a373"
  }).then(function () {
    window.location.href = "index.html";
  });
}

mostrarCarrito();