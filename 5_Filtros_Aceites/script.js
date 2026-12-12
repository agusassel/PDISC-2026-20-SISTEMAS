
let stock = JSON.parse(localStorage.getItem("stockTaller")) || {
    filtros: 10,
    aceites: 15
};

function actualizarStock() {
    document.getElementById("filtros").textContent = stock.filtros;
    document.getElementById("aceites").textContent = stock.aceites;

    localStorage.setItem("stockTaller", JSON.stringify(stock));
}

function agregar(producto) {
    let cantidad = Number(document.getElementById("cantidad").value);

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        mostrarMensaje("Ingresá una cantidad válida.");
        return;
    }

    stock[producto] += cantidad;
    actualizarStock();
    mostrarMensaje("Ingreso registrado correctamente.");
}

function vender(producto) {
    let cantidad = Number(document.getElementById("cantidad").value);

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        mostrarMensaje("Ingresá una cantidad válida.");
        return;
    }

    if (cantidad > stock[producto]) {
        mostrarMensaje("No hay suficiente stock.");
        return;
    }

    stock[producto] -= cantidad;
    actualizarStock();
    mostrarMensaje("Venta registrada correctamente.");
}

function mostrarMensaje(mensaje) {
    document.getElementById("mensaje").textContent = mensaje;
}

actualizarStock();
