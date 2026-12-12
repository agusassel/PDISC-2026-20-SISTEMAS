
let stock = JSON.parse(localStorage.getItem("repuestosBici")) || {
    camaras: 15,
    cubiertas: 10
};

function actualizar() {
    document.getElementById("camaras").textContent = stock.camaras;
    document.getElementById("cubiertas").textContent = stock.cubiertas;

    localStorage.setItem("repuestosBici", JSON.stringify(stock));
}

function modificar(producto, operacion) {
    let cantidad = Number(document.getElementById("cantidad").value);
    let mensaje = document.getElementById("mensaje");

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        mensaje.textContent = "Ingresá una cantidad válida.";
        return;
    }

    if (operacion === -1 && cantidad > stock[producto]) {
        mensaje.textContent = "No hay suficientes repuestos.";
        return;
    }

    stock[producto] += cantidad * operacion;
    actualizar();

    mensaje.textContent = "Operación realizada correctamente.";
}

actualizar();
