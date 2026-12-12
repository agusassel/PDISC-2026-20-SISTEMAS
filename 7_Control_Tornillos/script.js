
let stock = Number(localStorage.getItem("stockTornillos"));

if (localStorage.getItem("stockTornillos") === null) {
    stock = 100;
}

function actualizar() {
    document.getElementById("stock").textContent = stock;
    localStorage.setItem("stockTornillos", stock);
}

function obtenerCantidad() {
    let cantidad = Number(document.getElementById("cantidad").value);

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        document.getElementById("mensaje").textContent =
            "Ingresá una cantidad válida.";
        return null;
    }

    return cantidad;
}

function agregar() {
    let cantidad = obtenerCantidad();
    if (cantidad === null) return;

    stock += cantidad;
    actualizar();
    document.getElementById("mensaje").textContent =
        "Tornillos ingresados correctamente.";
}

function retirar() {
    let cantidad = obtenerCantidad();
    if (cantidad === null) return;

    if (cantidad > stock) {
        document.getElementById("mensaje").textContent =
            "No hay suficientes tornillos.";
        return;
    }

    stock -= cantidad;
    actualizar();
    document.getElementById("mensaje").textContent =
        "Retiro registrado correctamente.";
}

actualizar();
