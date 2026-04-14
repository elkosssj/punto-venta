const urlParams = new URLSearchParams(window.location.search);
const numeroMesa = urlParams.get('mesa');
const orderTableTitle = document.getElementById('orderTableTitle');

if (numeroMesa) {
    orderTableTitle.textContent = `Comanda: Mesa ${numeroMesa}`;
} else {
    orderTableTitle.textContent = `Comanda Nueva`;
}

const categorias = [
    { id: 'entradas', nombre: 'Entradas y Sopas' },
    { id: 'guisados', nombre: 'Guisados' },
    { id: 'fuertes', nombre: 'Platos Fuertes' },
    { id: 'postres', nombre: 'Postres' },
    { id: 'bebidas', nombre: 'Bebidas' }
];

const productos = [
    { id: 1, nombre: "Sopa Azteca", precio: 65.0000, categoria: "entradas" },
    { id: 2, nombre: "Guacamole con Totopos", precio: 85.0000, categoria: "entradas" },
    { id: 11, nombre: "Queso Fundido c/Chorizo", precio: 110.0000, categoria: "entradas" },
    { id: 12, nombre: "Ensalada César", precio: 95.0000, categoria: "entradas" },
    { id: 13, nombre: "Nachos Supremos", precio: 120.0000, categoria: "entradas" },
    { id: 14, nombre: "Tostadas de Ceviche", precio: 135.0000, categoria: "entradas" },
    { id: 15, nombre: "Dedos de Queso", precio: 80.0000, categoria: "entradas" },
    { id: 3, nombre: "Asado de Boda", precio: 145.0000, categoria: "guisados" },
    { id: 4, nombre: "Mole Poblano", precio: 130.0000, categoria: "guisados" },
    { id: 16, nombre: "Chicharrón en Salsa Verde", precio: 115.0000, categoria: "guisados" },
    { id: 17, nombre: "Tinga de Pollo", precio: 110.0000, categoria: "guisados" },
    { id: 18, nombre: "Cochinita Pibil", precio: 135.0000, categoria: "guisados" },
    { id: 19, nombre: "Picadillo Tradicional", precio: 105.0000, categoria: "guisados" },
    { id: 5, nombre: "Rib Eye 400g", precio: 350.0000, categoria: "fuertes" },
    { id: 6, nombre: "Pechuga Rellena", precio: 180.0000, categoria: "fuertes" },
    { id: 20, nombre: "Salmón a la Plancha", precio: 220.0000, categoria: "fuertes" },
    { id: 21, nombre: "T-Bone 500g", precio: 380.0000, categoria: "fuertes" },
    { id: 22, nombre: "Enchiladas Suizas", precio: 140.0000, categoria: "fuertes" },
    { id: 23, nombre: "Fajitas Mixtas", precio: 195.0000, categoria: "fuertes" },
    { id: 24, nombre: "Milanesa de Res", precio: 160.0000, categoria: "fuertes" },
    { id: 7, nombre: "Pastel de Elote", precio: 70.0000, categoria: "postres" },
    { id: 8, nombre: "Flan Napolitano", precio: 60.0000, categoria: "postres" },
    { id: 25, nombre: "Churros c/ Chocolate", precio: 65.0000, categoria: "postres" },
    { id: 26, nombre: "Cheesecake de Fresa", precio: 85.0000, categoria: "postres" },
    { id: 27, nombre: "Helado Artesanal", precio: 50.0000, categoria: "postres" },
    { id: 28, nombre: "Arroz con Leche", precio: 45.0000, categoria: "postres" },
    { id: 9, nombre: "Limonada Natural", precio: 40.0000, categoria: "bebidas" },
    { id: 10, nombre: "Cerveza Artesanal", precio: 80.0000, categoria: "bebidas" },
    { id: 29, nombre: "Naranjada", precio: 40.0000, categoria: "bebidas" },
    { id: 30, nombre: "Refresco de Cola", precio: 35.0000, categoria: "bebidas" },
    { id: 31, nombre: "Agua de Jamaica", precio: 30.0000, categoria: "bebidas" },
    { id: 32, nombre: "Café de Olla", precio: 45.0000, categoria: "bebidas" },
    { id: 33, nombre: "Tequila Añejo (Copa)", precio: 120.0000, categoria: "bebidas" }
];

let categoriaActual = 'entradas';
let comanda = [];
if (numeroMesa) {
    const guardada = localStorage.getItem(`comanda_mesa_${numeroMesa}`);
    if (guardada) comanda = JSON.parse(guardada);
}

function guardarComanda() {
    if (numeroMesa) localStorage.setItem(`comanda_mesa_${numeroMesa}`, JSON.stringify(comanda));
}

let productoEditandoComentario = null; 

const categoriesBar = document.getElementById('categoriesBar');
const productsGrid = document.getElementById('productsGrid');
const ticketItems = document.getElementById('ticketItems');
const ticketTotal = document.getElementById('ticketTotal');

const commentModal = document.getElementById('commentModal');
const closeCommentModal = document.getElementById('closeCommentModal');
const commentProductName = document.getElementById('commentProductName');
const itemCommentInput = document.getElementById('itemComment');
const saveCommentBtn = document.getElementById('saveCommentBtn');

function renderCategories() {
    categoriesBar.innerHTML = '';
    categorias.forEach(cat => {
        const btn = document.createElement('button');
        btn.classList.add('btn-category');
        if (cat.id === categoriaActual) btn.classList.add('active');
        btn.textContent = cat.nombre;
        
        btn.onclick = () => {
            categoriaActual = cat.id;
            renderCategories(); 
            renderProducts();   
        };
        categoriesBar.appendChild(btn);
    });
}

function renderProducts() {
    productsGrid.innerHTML = '';
    const productosFiltrados = productos.filter(p => p.categoria === categoriaActual);

    productosFiltrados.forEach(prod => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <h4>${prod.nombre}</h4>
            <div class="price">$${prod.precio.toFixed(4)}</div>
        `;
        card.onclick = () => agregarAComanda(prod);
        productsGrid.appendChild(card);
    });
}

function agregarAComanda(producto) {
    const itemExistente = comanda.find(item => item.id === producto.id);
    if (itemExistente) {
        itemExistente.cantidad += 1;
    } else {
        comanda.push({
            lineId: Date.now(),
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1,
            categoria: producto.categoria, // <-- ¡AQUÍ ESTÁ LA CORRECCIÓN CLAVE!
            comentario: ""
        });
    }
    guardarComanda();
    renderTicket();
}

function cambiarCantidad(lineId, cambio) {
    const item = comanda.find(i => i.lineId === lineId);
    if (item) {
        item.cantidad += cambio;
        if (item.cantidad <= 0) {
            eliminarDeComanda(lineId);
        } else {
            guardarComanda();
            renderTicket();
        }
    }
}

function eliminarDeComanda(lineId) {
    comanda = comanda.filter(i => i.lineId !== lineId);
    guardarComanda();
    renderTicket();
}

function abrirModalComentario(lineId) {
    const item = comanda.find(i => i.lineId === lineId);
    if (item) {
        productoEditandoComentario = lineId;
        commentProductName.textContent = `Nota para: ${item.nombre}`;
        itemCommentInput.value = item.comentario; 
        commentModal.style.display = 'flex';
    }
}

closeCommentModal.onclick = () => { commentModal.style.display = 'none'; };

saveCommentBtn.onclick = () => {
    const item = comanda.find(i => i.lineId === productoEditandoComentario);
    if (item) {
        item.comentario = itemCommentInput.value.trim();
        guardarComanda();
        renderTicket();
    }
    commentModal.style.display = 'none';
};

function renderTicket() {
    ticketItems.innerHTML = '';
    let subtotal = 0;

    comanda.forEach(item => {
        const totalItem = item.precio * item.cantidad;
        subtotal += totalItem;

        const div = document.createElement('div');
        div.classList.add('ticket-item');
        
        let htmlComentario = item.comentario ? `<div class="item-comment-text">Nota: ${item.comentario}</div>` : '';

        div.innerHTML = `
            <div class="ticket-item-header">
                <span>${item.nombre}</span>
                <span>$${totalItem.toFixed(4)}</span>
            </div>
            <div class="ticket-item-controls">
                <div class="qty-controls">
                    <button class="btn-qty" onclick="cambiarCantidad(${item.lineId}, -1)">-</button>
                    <span>${item.cantidad}</span>
                    <button class="btn-qty" onclick="cambiarCantidad(${item.lineId}, 1)">+</button>
                </div>
                <div class="action-controls">
                    <button class="btn-action" title="Agregar Comentario" onclick="abrirModalComentario(${item.lineId})">📝</button>
                    <button class="btn-action" title="Eliminar" onclick="eliminarDeComanda(${item.lineId})">🗑️</button>
                </div>
            </div>
            ${htmlComentario}
        `;
        ticketItems.appendChild(div);
    });

    ticketTotal.textContent = `$${subtotal.toFixed(4)}`;
}

// === LÓGICA DE PAGO CON METODO ===
const btnPayOrder = document.getElementById('btnPayOrder');
const paymentModal = document.getElementById('paymentModal');
const closePaymentModal = document.getElementById('closePaymentModal');
const paymentTableTitle = document.getElementById('paymentTableTitle');
const payTotalFinal = document.getElementById('payTotalFinal');
const confirmPaymentBtn = document.getElementById('confirmPaymentBtn');

const btnEfectivo = document.getElementById('btnEfectivo');
const btnTarjeta = document.getElementById('btnTarjeta');

let totalCobro = 0;
let metodoSeleccionado = 'Efectivo';

btnEfectivo.onclick = () => {
    metodoSeleccionado = 'Efectivo';
    btnEfectivo.classList.add('active');
    btnTarjeta.classList.remove('active');
};

btnTarjeta.onclick = () => {
    metodoSeleccionado = 'Tarjeta';
    btnTarjeta.classList.add('active');
    btnEfectivo.classList.remove('active');
};

btnPayOrder.onclick = () => {
    if (comanda.length === 0) return alert("La orden está vacía.");
    
    totalCobro = comanda.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    
    paymentTableTitle.textContent = `Mesa ${numeroMesa || 'Nueva'}`;
    payTotalFinal.textContent = `$${totalCobro.toFixed(4)}`;
    
    paymentModal.style.display = 'flex';
};

closePaymentModal.onclick = () => { paymentModal.style.display = 'none'; };

confirmPaymentBtn.onclick = () => {
    let historial = JSON.parse(localStorage.getItem('historialVentas')) || [];
    
    comanda.forEach(item => {
        historial.push({
            fecha: new Date().toLocaleString(),
            mesa: numeroMesa || 'Barra',
            nombre: item.nombre,
            categoria: item.categoria || 'Sin categoría', // Por si hay datos viejos
            cantidad: item.cantidad,
            precio: item.precio,
            total: item.precio * item.cantidad,
            metodo: metodoSeleccionado // Guardamos si fue efectivo o tarjeta
        });
    });
    
    localStorage.setItem('historialVentas', JSON.stringify(historial));

    let mesasGuardadas = localStorage.getItem('mesasRestaurante');
    if (mesasGuardadas && numeroMesa) {
        let mesasLocales = JSON.parse(mesasGuardadas);
        const index = mesasLocales.findIndex(m => m.numero == numeroMesa);
        if (index !== -1) {
            if (mesasLocales[index].id <= 5) {
                mesasLocales[index].estado = 'libre';
                mesasLocales[index].nombre = '';
                mesasLocales[index].personas = 0;
            } else {
                mesasLocales.splice(index, 1);
            }
            localStorage.setItem('mesasRestaurante', JSON.stringify(mesasLocales));
        }
    }

    if (numeroMesa) localStorage.removeItem(`comanda_mesa_${numeroMesa}`);

    alert(`¡Cuenta cobrada con ${metodoSeleccionado}!\nTicket guardado en el historial de caja.`);
    comanda = [];
    paymentModal.style.display = 'none';
    window.location.href = 'mesas.html';
};

renderCategories();
renderProducts();
renderTicket();