
let stock = JSON.parse(localStorage.getItem("stockOptica")) || {
    armazones: 20,
    cristales: 30
};

function actualizar() {
    document.getElementById("armazones").textContent = stock.armazones;
    document.getElementById("cristales").textContent = stock.cristales;

    localStorage.setItem("stockOptica", JSON.stringify(stock));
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

    mensaje.textContent = "Stock actualizado correctamente.";
}

actualizar();
