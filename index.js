const btnCarrito = document.getElementById('btn-carrito');
const btnCerrar = document.getElementById('btn-cerrar');
const carrito = document.getElementById('carrito-contenedor');

function toggleCarrito() {
    carrito.classList.toggle('mostrar-carrito');
}

btnCarrito.addEventListener('click', toggleCarrito);
btnCerrar.addEventListener('click', toggleCarrito);