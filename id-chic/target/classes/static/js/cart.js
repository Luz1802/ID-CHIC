// Manejo del carrito de compras (simple, con resumen y método de pago)
class Cart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
        this.paymentMethod = localStorage.getItem('paymentMethod') || null;
        this.updateCartCount();
    }

    // ---- Preferencias de pago ----
    setPaymentMethod(method) {
        this.paymentMethod = method;
        localStorage.setItem('paymentMethod', method);
    }
    getPaymentMethod() {
        return this.paymentMethod || localStorage.getItem('paymentMethod') || null;
    }

    // ---- Items ----
    addItem(product, quantity = 1) {
        const productoActual = (window.productos || []).find(p => p.id === product.id) || product;
        if (!productoActual || productoActual.stock < 1) {
            this.mostrarMensaje('Lo sentimos, este producto está agotado.', 'error');
            return false;
        }

        const existingItem = this.items.find(item => item.id === product.id);
        if (existingItem) {
            if (existingItem.quantity + quantity > productoActual.stock) {
                this.mostrarMensaje('No hay suficiente stock disponible.', 'error');
                return false;
            }
            existingItem.quantity += quantity;
        } else {
            if (quantity > productoActual.stock) {
                this.mostrarMensaje('No hay suficiente stock disponible.', 'error');
                return false;
            }
            this.items.push({ ...productoActual, quantity });
        }

        this.saveCart();
        this.updateCartCount();
        return true;
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartCount();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (!item) return false;

        const product = (window.productos || []).find(p => p.id === productId) || item;
        if (product && quantity > product.stock) {
            this.mostrarMensaje('No hay suficiente stock disponible.', 'error');
            return false;
        }

        item.quantity = quantity;
        this.saveCart();
        this.updateCartCount();
        return true;
    }

    // ---- Totales / Resumen ----
    getSubtotal() {
        return this.items.reduce((total, item) => total + (Number(item.precio) * Number(item.quantity)), 0);
    }

    // Envío fijo $9.000; gratis desde $60.000
    getShipping(subtotal = null) {
        const sb = subtotal ?? this.getSubtotal();
        return sb >= 60000 ? 0 : (sb > 0 ? 9000 : 0);
    }

    getTotal() {
        const subtotal = this.getSubtotal();
        return subtotal + this.getShipping(subtotal);
    }

    getSummary() {
        const subtotal = this.getSubtotal();
        const shipping = this.getShipping(subtotal);
        const total = subtotal + shipping;
        const itemsCount = this.items.reduce((acc, it) => acc + Number(it.quantity), 0);
        return { itemsCount, subtotal, shipping, total, paymentMethod: this.getPaymentMethod() };
    }

    // ---- Persistencia ----
    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    clear() {
        this.items = [];
        this.saveCart();
        this.updateCartCount();
    }

    updateCartCount() {
        const count = this.items.reduce((total, item) => total + Number(item.quantity), 0);
        const cartCountElem = document.getElementById('cart-count');
        if (cartCountElem) {
            cartCountElem.textContent = count;
        }
    }

    // ---- Checkout (versión simple; PUT por producto para actualizar stock) ----
    async checkout() {
        if (this.items.length === 0) {
            this.mostrarMensaje('El carrito está vacío', 'error');
            return false;
        }
        if (!this.getPaymentMethod()) {
            this.mostrarMensaje('Selecciona un método de pago.', 'error');
            return false;
        }

        // Verificar stock antes de procesar la compra
        let agotado = null;
        for (const item of this.items) {
            const product = (window.productos || []).find(p => p.id === item.id) || item;
            if (!product || product.stock < item.quantity) {
                agotado = item;
                break;
            }
        }
        if (agotado) {
            this.mostrarMensaje(`No se pudo realizar la compra: "${agotado.nombre}" no tiene suficiente stock.`, 'error');
            return false;
        }

        // Actualizar stock en el backend (ADMIN requerido en tu backend original; ajusta si es necesario)
        try {
            await Promise.all(this.items.map(item => {
                const product = (window.productos || []).find(p => p.id === item.id) || item;
                const nuevoStock = Number(product.stock) - Number(item.quantity);
                return fetch(`/api/productos/${item.id}/stock`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(nuevoStock)
                });
            }));
        } catch {
            this.mostrarMensaje('Error al actualizar el stock en el servidor.', 'error');
            return false;
        }

        // Limpiar carrito tras compra
        this.clear();

        this.mostrarMensaje('¡Compra realizada con éxito!', 'success');
        return true;
    }

    // ---- UI toast ----
    mostrarMensaje(mensaje, tipo = 'success') {
        const div = document.createElement('div');
        div.className =
            `fixed top-4 right-4 px-6 py-3 rounded shadow-lg z-50 ${tipo === 'success' ? 'bg-green-500' : 'bg-red-500'} text-white`;
        div.textContent = mensaje;
        document.body.appendChild(div);
        setTimeout(() => div.remove(), 2000);
    }
}

// Inicializar carrito
const cart = new Cart();
