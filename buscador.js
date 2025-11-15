// buscador.js
const searchInput = document.getElementById('searchInput');
const items = document.querySelectorAll('.item');

searchInput.addEventListener('input', () => {
    const filter = searchInput.value.toLowerCase();
    items.forEach(item => {
        const nombre = item.getAttribute('data-nombre').toLowerCase();
        if (nombre.includes(filter)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
});
