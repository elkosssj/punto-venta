const ventasBody = document.getElementById('ventasBody');
const activeTablesList = document.getElementById('activeTablesList');
const granTotalElement = document.getElementById('granTotal');
const totalEfectivoElement = document.getElementById('totalEfectivo');
const totalTarjetaElement = document.getElementById('totalTarjeta');

// === 1. CARGAR CUENTAS ACTIVAS ===
const mesas = JSON.parse(localStorage.getItem('mesasRestaurante')) || [];
const mesasOcupadas = mesas.filter(m => m.estado === 'ocupada');

if (mesasOcupadas.length === 0) {
    activeTablesList.innerHTML = '<p style="color: #666; font-style: italic;">No hay mesas ocupadas en este momento.</p>';
} else {
    mesasOcupadas.forEach(mesa => {
        const comanda = JSON.parse(localStorage.getItem(`comanda_mesa_${mesa.numero}`)) || [];
        const totalCuenta = comanda.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
        
        const div = document.createElement('div');
        div.classList.add('active-card');
        div.innerHTML = `
            <div>
                <strong style="font-size: 18px; color: #8B0000;">Mesa ${mesa.numero}</strong>
                <span style="color: #666; margin-left: 10px;">${mesa.nombre ? mesa.nombre : 'Sin nombre asignado'} (${mesa.personas} pax)</span>
            </div>
            <div style="font-size: 20px; font-weight: bold;">
                Deuda actual: <span style="color: #2E7D32;">$${totalCuenta.toFixed(4)}</span>
            </div>
        `;
        activeTablesList.appendChild(div);
    });
}

// === 2. HISTORIAL DE VENTAS Y SEPARACIÓN DE PAGOS ===
const historialVentas = JSON.parse(localStorage.getItem('historialVentas')) || [];

let granTotal = 0;
let totalEfectivo = 0;
let totalTarjeta = 0;

const categoriasCount = {
    entradas: 0, guisados: 0, fuertes: 0, postres: 0, bebidas: 0
};

historialVentas.forEach(venta => {
    // Sumar totales generales y por método de pago
    granTotal += venta.total;
    
    // Si la venta tiene método, lo sumamos. Si es un dato viejo, asumimos Efectivo.
    const metodoReal = venta.metodo || 'Efectivo'; 
    if (metodoReal === 'Tarjeta') {
        totalTarjeta += venta.total;
    } else {
        totalEfectivo += venta.total;
    }
    
    // Sumar a la categoría para el gráfico (Ignoramos los "Undefined" viejos para que no rompa el gráfico)
    const cat = venta.categoria;
    if (cat && categoriasCount[cat] !== undefined) {
        categoriasCount[cat] += venta.cantidad;
    }

    // Dibujar fila en la tabla
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td style="font-size: 12px; color: #666;">${venta.fecha}</td>
        <td><b>Mesa ${venta.mesa}</b></td>
        <td style="font-weight: bold; color: ${metodoReal === 'Tarjeta' ? '#3498DB' : '#F1C40F'};">${metodoReal}</td>
        <td style="text-transform: capitalize;">${cat || 'Desconocido'}</td>
        <td>${venta.nombre}</td>
        <td>${venta.cantidad}</td>
        <td style="font-weight: bold; color: #8B0000;">$${venta.total.toFixed(4)}</td>
    `;
    ventasBody.appendChild(tr);
});

// Imprimir los 3 totales en la parte superior derecha
granTotalElement.textContent = `$${granTotal.toFixed(4)}`;
totalEfectivoElement.textContent = `$${totalEfectivo.toFixed(4)}`;
totalTarjetaElement.textContent = `$${totalTarjeta.toFixed(4)}`;

// === 3. GRÁFICO DE PASTEL CORRECTO ===
const ctx = document.getElementById('myPieChart').getContext('2d');

new Chart(ctx, {
    type: 'pie',
    data: {
        labels: ['Entradas', 'Guisados', 'Platos Fuertes', 'Postres', 'Bebidas'],
        datasets: [{
            data: [
                categoriasCount.entradas,
                categoriasCount.guisados,
                categoriasCount.fuertes,
                categoriasCount.postres,
                categoriasCount.bebidas
            ],
            backgroundColor: [
                '#D5C4A1', 
                '#E67E22', 
                '#8B0000', 
                '#F1C40F', 
                '#3498DB'  
            ],
            borderWidth: 2,
            borderColor: '#FFFFFF'
        }]
    },
    options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
});