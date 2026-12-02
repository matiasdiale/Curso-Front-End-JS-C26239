const URL_API = "./data/productos.json";
let productos = [];

function cargarProductos() {
  return fetch(URL_API)
    .then(function (respuesta) {
      if (!respuesta.ok) {
        throw new Error("Error " + respuesta.status);
      }
      return respuesta.json();
    })
    .then(function (datos) {
      productos = datos;
      return productos;
    });
}