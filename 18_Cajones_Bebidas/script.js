
let stock = localStorage.getItem("cajonesBebidas") === null
    ? 30
    : Number(localStorage.getItem("cajonesBebidas"));

let movimientos = JSON.parse(localStorage.getItem("movimientosBebidas")) || [];

function actualizar() {
    document.getElementById("stock").textContent = stock;

    localStorage.setItem("cajonesBebidas", stock);
    localStorage.setItem("movimientosBebidas", JSON.stringify(movimientos));

    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    movimientos.forEach(movimiento => {
        let elemento = document.createElement("li");
        elemento.textContent = movimiento;
        lista.appendChild(elemento);
    });
}

function obtenerCantidad() {
    let cantidad = Number(document.getElementById("cantidad").value);

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        alert("Ingresá una cantidad válida.");
        return null;
    }

    return cantidad;
}

function ingresar() {
    let cantidad = obtenerCantidad();
    if (cantidad === null) return;

    stock += cantidad;
    movimientos.push("Ingreso de " + cantidad + " cajones.");

    actualizar();
}

function retirar() {
    let cantidad = obtenerCantidad();
    if (cantidad === null) return;

    if (cantidad > stock) {
        alert("No hay suficientes cajones.");
        return;
    }

    stock -= cantidad;
    movimientos.push("Salida de " + cantidad + " cajones.");

    actualizar();
}

actualizar();
