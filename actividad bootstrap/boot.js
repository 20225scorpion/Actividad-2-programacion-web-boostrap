let listaIngresos = [
    { id: "F-100", desc: "Reserva Habitacion", valor: 350000 }
];

let listaGastos = [
    { id: "G-01", cat: "Energía (Enertolima)", valor: 150000 }
];

function actualizarTodo() {
    let totalIngresos = 0;
    let totalGastos = 0;

    const tIng = document.getElementById('tabla-ingresos');
    tIng.innerHTML = "";
    listaIngresos.forEach(i => {
        totalIngresos += i.valor;
        tIng.innerHTML += `<tr><td>${i.id}</td><td>${i.desc}</td><td class="fw-bold">$${i.valor.toLocaleString()}</td></tr>`;
    });

    const tGas = document.getElementById('tabla-gastos');
    tGas.innerHTML = "";
    listaGastos.forEach(g => {
        totalGastos += g.valor;
        tGas.innerHTML += `<tr><td>${g.id}</td><td>${g.cat}</td><td class="text-danger fw-bold">$${g.valor.toLocaleString()}</td></tr>`;
    });

    const ganancia = totalIngresos - totalGastos;
    const iva = totalIngresos * 0.19;

    document.getElementById('dash-ingresos').innerText = `$${totalIngresos.toLocaleString()}`;
    document.getElementById('dash-gastos').innerText = `$${totalGastos.toLocaleString()}`;
    document.getElementById('dash-ganancia').innerText = `$${ganancia.toLocaleString()}`;
    document.getElementById('dash-iva').innerText = `$${iva.toLocaleString()}`;
    document.getElementById('tax-total').innerText = `$${iva.toLocaleString()}`;
}

function guardarIngreso() {
    const id = document.getElementById('in-factura').value;
    const desc = document.getElementById('in-desc').value;
    const valor = parseInt(document.getElementById('in-valor').value);

    if(id && desc && valor) {
        listaIngresos.push({ id, desc, valor });
        actualizarTodo();
        bootstrap.Modal.getInstance(document.getElementById('modalIngreso')).hide();
        document.getElementById('in-factura').value = ""; 
        document.getElementById('in-desc').value = ""; 
        document.getElementById('in-valor').value = "";
    }
}

function guardarGasto() {
    const id = document.getElementById('ex-id').value;
    const cat = document.getElementById('ex-cat').value;
    const valor = parseInt(document.getElementById('ex-valor').value);

    if(id && valor) {
        listaGastos.push({ id, cat, valor });
        actualizarTodo();
        bootstrap.Modal.getInstance(document.getElementById('modalGasto')).hide();
        document.getElementById('ex-id').value = ""; 
        document.getElementById('ex-valor').value = "";
    }
}

function navegar(seccion) {
    document.querySelectorAll('.seccion-pagina').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-link-custom').forEach(l => l.classList.remove('active'));

    document.getElementById('seccion-' + seccion).classList.add('active');
    document.getElementById('link-' + seccion).classList.add('active');
    document.getElementById('titulo-pagina').innerText = seccion.toUpperCase();
}

window.onload = actualizarTodo;