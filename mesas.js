let mesasGuardadas = localStorage.getItem('mesasRestaurante');
let mesas = [];

if (mesasGuardadas) {
    mesas = JSON.parse(mesasGuardadas); 
} else {
    mesas = [
        { id: 1, numero: 1, estado: 'libre', nombre: '', personas: 0 },
        { id: 2, numero: 2, estado: 'libre', nombre: '', personas: 0 },
        { id: 3, numero: 3, estado: 'libre', nombre: '', personas: 0 },
        { id: 4, numero: 4, estado: 'libre', nombre: '', personas: 0 },
        { id: 5, numero: 5, estado: 'libre', nombre: '', personas: 0 }
    ];
    guardarMesas();
}

function guardarMesas() {
    localStorage.setItem('mesasRestaurante', JSON.stringify(mesas));
}

const tablesGrid = document.getElementById('tablesGrid');
const btnAddTable = document.getElementById('btnAddTable');

const tableModal = document.getElementById('tableModal');
const closeModal = document.getElementById('closeModal');
const modalTitle = document.getElementById('modalTitle');
const modalStatus = document.getElementById('modalStatus');
const btnTakeOrder = document.getElementById('btnTakeOrder');
const btnToggleStatus = document.getElementById('btnToggleStatus');
const btnEditTable = document.getElementById('btnEditTable'); 
const btnDeleteTable = document.getElementById('btnDeleteTable'); 

const addTableModal = document.getElementById('addTableModal');
const closeAddModal = document.getElementById('closeAddModal');
const confirmAddTable = document.getElementById('confirmAddTable');
const clientNameInput = document.getElementById('clientName');
const numPeopleInput = document.getElementById('numPeople');

const editTableModal = document.getElementById('editTableModal');
const closeEditModal = document.getElementById('closeEditModal');
const confirmEditTable = document.getElementById('confirmEditTable');
const editClientNameInput = document.getElementById('editClientName');
const editNumPeopleInput = document.getElementById('editNumPeople');
const editModalTitle = document.getElementById('editModalTitle');

let mesaSeleccionadaId = null;

function renderMesas() {
    tablesGrid.innerHTML = ''; 
    mesas.forEach(mesa => {
        const tableDiv = document.createElement('div');
        tableDiv.classList.add('table-card');
        if (mesa.estado === 'ocupada') tableDiv.classList.add('occupied');

        let htmlMesa = `
            <h3>Mesa ${mesa.numero}</h3>
            <p class="table-status">${mesa.estado}</p>
        `;
        if (mesa.estado === 'ocupada' && mesa.nombre !== '') {
            htmlMesa += `<p class="table-details">${mesa.nombre} (${mesa.personas} pax)</p>`;
        }

        tableDiv.innerHTML = htmlMesa;
        tableDiv.onclick = () => abrirModal(mesa);
        tablesGrid.appendChild(tableDiv);
    });
}

function abrirModal(mesa) {
    mesaSeleccionadaId = mesa.id;
    modalTitle.textContent = `Mesa ${mesa.numero}`;
    modalStatus.textContent = mesa.estado;
    modalStatus.style.color = mesa.estado === 'ocupada' ? '#8B0000' : '#2E7D32';

    if (mesa.estado === 'libre') {
        btnToggleStatus.textContent = 'Marcar como Ocupada';
        btnEditTable.style.display = 'none'; 
    } else {
        btnToggleStatus.textContent = 'Liberar Mesa';
        btnEditTable.style.display = 'block'; 
    }

    if (mesa.id <= 5) {
        btnDeleteTable.style.display = 'none'; 
    } else {
        btnDeleteTable.style.display = 'block'; 
    }

    tableModal.style.display = 'flex';
}

function cerrarModal() {
    tableModal.style.display = 'none';
    mesaSeleccionadaId = null;
}
closeModal.onclick = cerrarModal;

btnToggleStatus.onclick = () => {
    if (mesaSeleccionadaId !== null) {
        mesas = mesas.map(m => {
            if (m.id === mesaSeleccionadaId) {
                if (m.estado === 'ocupada') {
                    // Borrar comanda si se libera
                    localStorage.removeItem(`comanda_mesa_${m.numero}`);
                    return { ...m, estado: 'libre', nombre: '', personas: 0 };
                } else {
                    return { ...m, estado: 'ocupada' };
                }
            }
            return m;
        });
        guardarMesas(); 
        renderMesas(); 
        cerrarModal(); 
    }
};

btnTakeOrder.onclick = () => {
    const mesaActual = mesas.find(m => m.id === mesaSeleccionadaId);
    window.location.href = `orden.html?mesa=${mesaActual.numero}`;
};

btnDeleteTable.onclick = () => {
    if (mesaSeleccionadaId <= 5) return;
    if (confirm("¿Estás seguro de que deseas eliminar esta mesa adicional?")) {
        const mesaEliminar = mesas.find(m => m.id === mesaSeleccionadaId);
        if(mesaEliminar) localStorage.removeItem(`comanda_mesa_${mesaEliminar.numero}`);
        
        mesas = mesas.filter(m => m.id !== mesaSeleccionadaId);
        guardarMesas(); 
        renderMesas();
        cerrarModal();
    }
};

btnEditTable.onclick = () => {
    const mesaActual = mesas.find(m => m.id === mesaSeleccionadaId);
    editModalTitle.textContent = `Editar Mesa ${mesaActual.numero}`;
    editClientNameInput.value = mesaActual.nombre;
    editNumPeopleInput.value = mesaActual.personas;
    tableModal.style.display = 'none';
    editTableModal.style.display = 'flex';
};

closeEditModal.onclick = () => { editTableModal.style.display = 'none'; };

confirmEditTable.onclick = () => {
    const nombre = editClientNameInput.value.trim();
    const personas = parseInt(editNumPeopleInput.value);
    if (nombre === '' || isNaN(personas) || personas <= 0) return alert("Por favor ingresa un nombre y cantidad válida.");
    
    mesas = mesas.map(m => m.id === mesaSeleccionadaId ? { ...m, nombre, personas } : m);
    guardarMesas(); 
    renderMesas();
    editTableModal.style.display = 'none';
};

btnAddTable.onclick = () => {
    clientNameInput.value = '';
    numPeopleInput.value = '';
    addTableModal.style.display = 'flex';
};
closeAddModal.onclick = () => addTableModal.style.display = 'none';

confirmAddTable.onclick = () => {
    const nombre = clientNameInput.value.trim();
    const personas = parseInt(numPeopleInput.value);
    if (nombre === '' || isNaN(personas) || personas <= 0) return alert("Por favor ingresa un nombre y cantidad válida.");
    
    const numerosExistentes = mesas.map(m => m.numero);
    const maxNumero = numerosExistentes.length > 0 ? Math.max(...numerosExistentes) : 0;
    
    mesas.push({
        id: Date.now(), 
        numero: maxNumero + 1,
        estado: 'ocupada',
        nombre: nombre,
        personas: personas
    });
    guardarMesas(); 
    renderMesas();
    addTableModal.style.display = 'none'; 
};

renderMesas();