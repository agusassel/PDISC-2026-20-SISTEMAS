
let stock = localStorage.getItem("pinturaBlanca") === null
    ? 50
    : Number(localStorage.getItem("pinturaBlanca"));

function actualizar() {
    document.getElementById("stock").textContent = stock;
    localStorage.setItem("pinturaBlanca", stock);
}

function obtenerCantidad() {
    let cantidad = Number(document.getElementById("cantidad").value);

    if (!Number.isFinite(cantidad) || cantidad <= 0) {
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
        "Pintura agregada correctamente.";
}

function vender() {
    let cantidad = obtenerCantidad();
    if (cantidad === null) return;

    if (cantidad > stock) {
        document.getElementById("mensaje").textContent =
            "No hay suficiente pintura.";
        return;
    }

    stock -= cantidad;
    actualizar();

    document.getElementById("mensaje").textContent =
        "Venta registrada correctamente.";
}

actualizar();
