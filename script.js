// Productos disponibles
const products = [
    {
        id: 1,
        name: "Globulina Verde",
        price: 1250000,
        stock: 15,
        image: "suero.jpg"
    },
    {
        id: 2,
        name: "Armamento explosivo de alta latencia",
        price: 850000,
        stock: 3,
        image: "granada.jpg"
    },
    {
        id: 3,
        name: "Credencial de uso empresarial",
        price: 250,
        stock: 42,
        image: "permisos.jpg"
    },
    {
        id: 4,
        name: "Frasco con araña mutante",
        price: 320000,
        stock: 28,
        image: "araña.jpg"
    },
    {
        id: 5,
        name: "Aerodeslizador",
        price: 1750000,
        stock: 0,
        image: "aero.jpg"
    },
    {
        id: 6,
        name: "Maletin STARK",
        price: 95000,
        stock: 67,
        image: "maletin.jpg"
    }
];

// Función para formatear precios
function formatPrice(price) {
    return '$' + price.toLocaleString('es-MX') + ' MXN';
}

// Función para actualizar el contador del carrito
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('oscorpCart')) || [];
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(element => {
        element.textContent = totalItems;
    });
}

// Función para actualizar el stock de productos
function updateProductStock() {
    const cart = JSON.parse(localStorage.getItem('oscorpCart')) || [];
    
    products.forEach(product => {
        const cartItem = cart.find(item => item.id === product.id);
        const availableStock = product.stock - (cartItem ? cartItem.quantity : 0);
        
        const productCard = document.querySelector(`.product-card[data-id="${product.id}"]`);
        if (productCard) {
            const stockElement = productCard.querySelector('.product-stock');
            const button = productCard.querySelector('.product-button');
            
            if (availableStock <= 0) {
                if (stockElement) {
                    stockElement.textContent = "AGOTADO";
                    stockElement.className = "product-stock out-of-stock";
                }
                if (button) {
                    button.disabled = true;
                    button.textContent = "AGOTADO";
                    button.classList.remove("circuit-btn");
                }
            } else {
                if (stockElement) {
                    stockElement.textContent = `STOCK: ${availableStock}`;
                    stockElement.className = availableStock <= 5 ? 
                        "product-stock low-stock" : "product-stock";
                }
            }
        }
    });
}

// Función para agregar al carrito
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let cart = JSON.parse(localStorage.getItem('oscorpCart')) || [];
    const cartItem = cart.find(item => item.id === productId);

    // Verificar stock disponible
    const currentStock = product.stock - (cartItem ? cartItem.quantity : 0);
    if (currentStock <= 0) {
        alert("Este producto está agotado");
        return;
    }

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image
        });
    }

    localStorage.setItem('oscorpCart', JSON.stringify(cart));
    updateCartCount();
    updateProductStock();
    
    // Mostrar notificación
    showNotification(`${product.name} agregado al carrito`);
}

// Función para mostrar notificación
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Inicializar la página
function initPage() {
    // Actualizar contador del carrito
    updateCartCount();
    
    // Asignar eventos a los botones "Añadir al carrito"
    document.querySelectorAll('.product-button.circuit-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            if (!isNaN(productId)) {
                addToCart(productId);
            }
        });
    });
    
    // Actualizar stock de productos
    updateProductStock();
}

// Evento cuando el DOM está cargado
document.addEventListener('DOMContentLoaded', initPage);

// Resto del código existente...
// Loader
window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");
    loader.style.opacity = "0";
    setTimeout(() => {
        loader.style.display = "none";
    }, 500);
});

// Navbar Scroll Effect
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    header.style.background = window.scrollY > 50 ? "rgba(10, 10, 10, 0.9)" : "transparent";
});

// Hexagon Menu
const hexagonMenu = document.querySelector(".hexagon-menu");
const navLinks = document.querySelector(".nav-links");

hexagonMenu.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
    if (!hexagonMenu.contains(e.target)) {
        navLinks.classList.remove("active");
    }
});

// Gallery Hover Effect
const galleryItems = document.querySelectorAll(".gallery-item");
galleryItems.forEach(item => {
    item.addEventListener("mouseenter", () => {
        item.style.transform = "scale(1.05)";
        item.style.boxShadow = "0 0 20px var(--oscorp-green)";
    });
    item.addEventListener("mouseleave", () => {
        item.style.transform = "scale(1)";
        item.style.boxShadow = "none";
    });
});

// Product Card Hover Effect
const productCards = document.querySelectorAll(".product-card");
productCards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px)";
        card.style.boxShadow = "0 10px 20px rgba(0, 255, 136, 0.3)";
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)";
        card.style.boxShadow = "none";
    });
});

// Añade esto al final de tu función initPage() o DOMContentLoaded
document.getElementById('generate-ticket')?.addEventListener('click', function() {
    // Guardar el carrito actual para el ticket
    const cart = JSON.parse(localStorage.getItem('oscorpCart')) || [];
    
    // Redirigir a la página del ticket
    window.location.href = 'ticket.html';
});

// Función para vaciar el carrito después de generar el ticket
function clearCartAfterPurchase() {
    localStorage.removeItem('oscorpCart');
    updateCartCount();
    updateProductStock();
}



function generateTicketFromCart() {
    const cart = JSON.parse(localStorage.getItem('oscorpCart')) || [];
    const ticketContent = document.getElementById('ticket-content');
    
    if (cart.length === 0) {
        ticketContent.innerHTML = '<p class="empty-message">No hay productos en el ticket</p>';
        return;
    }

    let html = `
        <div class="products-list">
            <h2>TUS PRODUCTOS</h2>
    `;

    let subtotal = 0;
    
    cart.forEach(item => {
        html += `
            <div class="product-item">
                <span class="product-name">${item.name} (${item.quantity})</span>
                <span class="product-price">${formatPrice(item.price * item.quantity)}</span>
            </div>
        `;
        subtotal += item.price * item.quantity;
    });

    const iva = subtotal * 0.16;
    const total = subtotal + iva;

    html += `
        </div>
        <div class="divider"></div>
        <div class="summary">
            <h2>RESUMEN DE COMPRA</h2>
            <div class="summary-row">
                <span class="summary-label">Subtotal:</span>
                <span class="summary-value">${formatPrice(subtotal)}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">IVA (16%):</span>
                <span class="summary-value">${formatPrice(iva)}</span>
            </div>
            <div class="summary-row total">
                <span class="summary-label">Total:</span>
                <span class="summary-value">${formatPrice(total)}</span>
            </div>
        </div>
        <div class="ticket-number">
            <p>Ticket #${generateTicketNumber()}</p>
            <p>Fecha: ${new Date().toLocaleString('es-MX')}</p>
        </div>
    `;

    ticketContent.innerHTML = html;
}

// Función para imprimir el ticket
function printTicket() {
    // Crear un clon del ticket para imprimir
    const ticket = document.querySelector('.ticket').cloneNode(true);
    
    // Eliminar botones
    const buttons = ticket.querySelectorAll('.btn, .no-print');
    buttons.forEach(btn => btn.remove());
    
    // Crear una ventana de impresión
    const printWindow = window.open('', '', 'width=800,height=600');
    printWindow.document.open();
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Ticket de Compra - Oscorp</title>
            <style>
                ${document.querySelector('style').innerHTML}
                body { background: white !important; margin: 0 !important; }
                @page { size: auto; margin: 0mm; }
            </style>
        </head>
        <body>
            ${ticket.outerHTML}
            <script>
                window.onload = function() {
                    setTimeout(function() {
                        window.print();
                        window.close();
                    }, 200);
                };
            </script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// Asignar evento al botón de imprimir
document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('.btn-primary')?.addEventListener('click', printTicket);
});