document.addEventListener('DOMContentLoaded', () => {
  const botonesAgregar = document.querySelectorAll('.producto button');
  const listaCarrito = document.getElementById('lista-carrito');
  const totalElemento = document.getElementById('total');
  const botonVaciar = document.getElementById('vaciar-carrito');

  let carrito = cargarCarrito();
  actualizarCarrito();

  botonesAgregar.forEach(boton => {
    boton.addEventListener('click', () => {
      const producto = boton.parentElement;
      const nombre = producto.querySelector('h3').textContent;
      const precioTexto = producto.querySelector('p').textContent;
      const precio = parseFloat(precioTexto.replace(/[^\d.]/g, ''));

      const itemExistente = carrito.find(item => item.nombre === nombre);
      if (itemExistente) {
        itemExistente.cantidad++;
      } else {
        carrito.push({ nombre, precio, cantidad: 1 });
      }

      actualizarCarrito();
    });
  });

  botonVaciar.addEventListener('click', () => {
    carrito = [];
    actualizarCarrito();
  });

  function actualizarCarrito() {
    listaCarrito.innerHTML = '';
    let total = 0;

    carrito.forEach(item => {
      const li = document.createElement('li');
      li.textContent = `${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad}`;
      listaCarrito.appendChild(li);
      total += item.precio * item.cantidad;
    });

    totalElemento.textContent = total.toFixed(2);
    guardarCarrito();
  }

  function cargarCarrito() {
    const carritoGuardado = localStorage.getItem('carrito');
    return carritoGuardado ? JSON.parse(carritoGuardado) : [];
  }

  function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }
});