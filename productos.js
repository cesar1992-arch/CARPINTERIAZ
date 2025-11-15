const categorias = document.querySelectorAll('nav.categorias a');
const productos = document.querySelectorAll('.producto');

categorias.forEach(categoria => {
    categoria.addEventListener('click', (e) => {
        e.preventDefault();

        const cat = categoria.getAttribute('data-categoria');

        // Quitar clase activa de todas las categorías
        categorias.forEach(c => c.classList.remove('activo'));
        // Agregar clase activa a la categoría seleccionada
        categoria.classList.add('activo');

        if (cat === "inicio") {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            productos.forEach(p => p.style.display = "flex");
        } else if (cat === "todos") {
            productos.forEach(p => p.style.display = "flex");
        } else {
            productos.forEach(producto => {
                const productoCat = producto.getAttribute('data-categoria');
                producto.style.display = (productoCat === cat) ? "flex" : "none";
            });
        }
    });
});