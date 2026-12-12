
let stock = Number(localStorage.getItem("stockPelotas")) || 20;

function actualizarStock() {
    document.getElementById("stock").textContent = stock;
    localStorage.setItem("stockPelotas", stock);
}

function agregarPelotas() {
    let cantidad = Number(document.getElementById("cantidad").value);

    if (cantidad <= 0 || !Number.isInteger(cantidad)) {
        mostrarMensaje("Ingresá una cantidad válida.");
        return;
    }

    stock += cantidad;
    actualizarStock();
    mostrarMensaje("Pelotas agregadas correctamente.");
}

function venderPelotas() {
    let cantidad = Number(document.getElementById("cantidad").value);

    if (cantidad <= 0 || !Number.isInteger(cantidad)) {
        mostrarMensaje("Ingresá una cantidad válida.");
        return;
    }

    if (cantidad > stock) {
        mostrarMensaje("No hay suficientes pelotas.");
        return;
    }

    stock -= cantidad;
    actualizarStock();
    mostrarMensaje("Venta registrada correctamente.");
}

function mostrarMensaje(mensaje) {
    document.getElementById("mensaje").textContent = mensaje;
}

actualizarStock();
