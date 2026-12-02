function mostrarProductos() {
  const grilla = document.getElementById("grilla-productos");
  grilla.innerHTML = "";

  for (let i = 0; i < productos.length; i++) {
    const producto = productos[i];

    grilla.innerHTML += `
      <article class="card">
        <div class="card-img-wrapper">
          <img src="${producto.imagen}" alt="${producto.nombre}">
          <span class="badge">${producto.categoria}</span>
        </div>
        <div class="card-body">
          <h3>${producto.nombre}</h3>
          <p>${producto.descripcion}</p>
          <div class="card-footer">
            <span class="price">${formatearPrecio(producto.precio)}</span>
            <button class="btn-card" onclick="agregarProducto(${producto.id})">
              <i class="fa-solid fa-cart-plus"></i> Agregar
            </button>
          </div>
        </div>
      </article>
    `;
  }
}

function mostrarCargando() {
  const grilla = document.getElementById("grilla-productos");
  grilla.innerHTML = `<p class="mensaje-grilla"><i class="fa-solid fa-spinner fa-spin"></i> Cargando variedades de café...</p>`;
}

function mostrarError() {
  const grilla = document.getElementById("grilla-productos");
  grilla.innerHTML = `<p class="mensaje-grilla">No pudimos cargar los productos. Probá de nuevo más tarde.</p>`;
}

mostrarCargando();

cargarProductos()
  .then(function () {
    mostrarProductos();
  })
  .catch(function (error) {
    console.error(error);
    mostrarError();
  });