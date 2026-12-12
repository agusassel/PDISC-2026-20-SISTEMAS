
let stock = JSON.parse(localStorage.getItem("accesorios")) || {
    hdmi: 20,
    cargadores: 15
};

function actualizar() {
    document.getElementById("hdmi").textContent = stock.hdmi;
    document.getElementById("cargadores").textContent = stock.cargadores;

    localStorage.setItem("accesorios", JSON.stringify(stock));
}

function modificar(producto, operacion) {
    let cantidad = Number(document.getElementById("cantidad").value);
    let mensaje = document.getElementById("mensaje");

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        mensaje.textContent = "Ingresá una cantidad válida.";
        return;
    }

    if (operacion === -1 && cantidad > stock[producto]) {
        mensaje.textContent = "No hay suficiente stock.";
        return;
    }

    stock[producto] += cantidad * operacion;
    actualizar();

    mensaje.textContent = "Operación realizada correctamente.";
}

actualizar();
