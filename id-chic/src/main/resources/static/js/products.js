// Lógica para mostrar los productos en la página de productos de ID CHIC

document.addEventListener('DOMContentLoaded', function () {
    // Tamaños MEDIOS forzados (en px)
    const CARD_W = 200;
    const CARD_H = 300;
    const IMG_SIZE = 120;

    // Cargar productos desde la API y renderizar
    function cargarProductosDesdeAPI(filtro = '') {
        fetch('/api/productos')
            .then(res => res.json())
            .then(apiProductos => {
                window.productos = apiProductos.map(p => {
                    const imagen = p.imagen?.startsWith('/') ? p.imagen : `/${p.imagen}`;
                    return { ...p, id: String(p.id), imagen, categoria: obtenerCategoriaPorNombre(p.nombre) };
                });
                renderizarProductos(filtro);
            });
    }

    // Categorizar por nombre
    function obtenerCategoriaPorNombre(nombre) {
        const n = nombre.toLowerCase();
        if (n.includes('porta carnet')) return 'porta-carnets';
        if (n.includes('lanyard')) return 'lanyards';
        if (n.includes('pin')) return 'pines';
        return 'otros';
    }

    // Crear tarjeta de producto (con tamaño inline forzado)
    function crearProductoCard(producto) {
        const esAdmin = localStorage.getItem('rol') === 'ADMIN';
        let controlesStock = '';

        if (esAdmin) {
            controlesStock = `
        <div class="flex items-center gap-2 mb-2">
          <button onclick="actualizarStockAdmin('${producto.id}', ${Math.max(producto.stock - 1, 0)})" class="px-2 py-1 bg-gray-200 rounded">-</button>
          <span class="font-bold">${producto.stock}</span>
          <button onclick="actualizarStockAdmin('${producto.id}', ${producto.stock + 1})" class="px-2 py-1 bg-gray-200 rounded">+</button>
        </div>
      `;
        }

        const botonEstado = producto.stock > 0
            ? `<button class="product-btn" style="font-size:.85rem;padding:.5rem .7rem;border-radius:8px" onclick="agregarAlCarrito('${producto.id}')">Agregar al carrito</button>`
            : `<button class="product-btn bg-gray-400 cursor-not-allowed" style="font-size:.85rem;padding:.5rem .7rem;border-radius:8px">Agotado</button>`;

        return `
      <div class="product-card card-hover flex-none snap-start"
           style="
             flex: none;
             width: ${CARD_W}px;
             height: ${CARD_H}px;
             padding: 12px;
             border-radius: 12px;
           ">
        <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy"
             style="
               width:${IMG_SIZE}px;
               height:${IMG_SIZE}px;
               object-fit:cover;
               border-radius:8px;
               margin-bottom:.5rem;
               border:1px solid #fbcfe8;
               display:block;
             ">
        <div class="product-info" style="display:flex;flex-direction:column;align-items:center;gap:.25rem;flex:1 1 auto;width:100%;">
          <h3 class="product-title" style="
                font-size:.95rem;font-weight:600;text-align:center;line-height:1.15;
                display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;
              ">
            ${producto.nombre}
          </h3>
          <p class="product-price" style="font-size:1rem;font-weight:700;color:#be185d;min-height:1.2em;">
            $${producto.precio.toLocaleString('es-CO')}
          </p>
          <p class="product-stock" style="font-size:.8rem;color:#555;min-height:1.2em;margin-bottom:.5rem;">
            Stock: ${producto.stock}
          </p>
          ${controlesStock}
        </div>
        ${botonEstado}
      </div>
    `;
    }

    // Mensaje cuando no hay resultados
    function mostrarMensajeNoResultados() {
        return `<div class="w-full text-center py-8 text-gray-500">No se encontró producto.</div>`;
    }

    // Renderizado por categoría (carrusel horizontal)
    function renderizarProductos(filtro = '') {
        const seccionPortaCarnets = document.getElementById('seccion-porta-carnets');
        const seccionLanyards     = document.getElementById('seccion-lanyards');
        const seccionPines        = document.getElementById('seccion-pines');

        let filtroLower = typeof filtro === 'string' ? filtro.toLowerCase() : '';

        const portaCarnets = productos.filter(p => p.categoria === 'porta-carnets' && p.nombre.toLowerCase().includes(filtroLower));
        const lanyards     = productos.filter(p => p.categoria === 'lanyards'     && p.nombre.toLowerCase().includes(filtroLower));
        const pines        = productos.filter(p => p.categoria === 'pines'        && p.nombre.toLowerCase().includes(filtroLower));

        seccionPortaCarnets.innerHTML = portaCarnets.length ? portaCarnets.map(crearProductoCard).join('') : mostrarMensajeNoResultados();
        seccionLanyards.innerHTML     = lanyards.length     ? lanyards.map(crearProductoCard).join('')     : mostrarMensajeNoResultados();
        seccionPines.innerHTML        = pines.length        ? pines.map(crearProductoCard).join('')        : mostrarMensajeNoResultados();
    }

    // Re-render inmediato si cambia el localStorage (logout desde navbar en iframe)
    window.addEventListener('storage', (e) => {
        if (e.key === 'rol') {
            window.actualizarVistaProductos?.();
        }
    });

    // Re-render si recibimos un postMessage de logout desde el iframe del navbar
    window.addEventListener('message', (e) => {
        if (e?.data?.type === 'logout') {
            window.actualizarVistaProductos?.();
        }
    });

    // Búsqueda
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', e => cargarProductosDesdeAPI(e.target.value));
    }

    // Inicializar
    cargarProductosDesdeAPI();

    // Exponer función global para actualizar luego de compra/stock
    window.actualizarVistaProductos = function() {
        const si = document.getElementById('search-input');
        cargarProductosDesdeAPI(si ? si.value : '');
    }
});

// Agregar al carrito
function agregarAlCarrito(idProducto) {
    const producto = productos.find(p => p.id === idProducto);
    if (producto) {
        if (typeof cart !== 'undefined' && cart.addItem(producto)) {
            const mensaje = document.createElement('div');
            mensaje.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded shadow-lg z-50';
            mensaje.textContent = '¡Producto agregado al carrito!';
            document.body.appendChild(mensaje);
            setTimeout(() => mensaje.remove(), 2000);

            const si = document.getElementById('search-input');
            if (typeof renderizarProductos === 'function') {
                renderizarProductos(si ? si.value : '');
            } else {
                window.actualizarVistaProductos?.();
            }
        }
    }
}

// Admin: actualizar stock (con guard por si intentan tras logout)
window.actualizarStockAdmin = async function(id, nuevoStock) {
    if (localStorage.getItem('rol') !== 'ADMIN') {
        alert('No autorizado');
        return;
    }
    if (nuevoStock < 0) return;

    const res = await fetch(`/api/productos/${id}/stock`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoStock)
    });

    if (res.ok) {
        window.actualizarVistaProductos();
    } else {
        alert('No autorizado o error al actualizar el stock');
    }
}
