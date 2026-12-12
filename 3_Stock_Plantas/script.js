
let stock = Number(localStorage.getItem("stockPlantas")) || 10;

function actualizarStock() {
    document.getElementById("stock").textContent = stock;
    localStorage.setItem("stockPlantas", stock);

    if (stock < 5) {
        document.getElementById("mensaje").textContent =
            "¡Alerta! Quedan pocas plantas.";
    } else {
        document.getElementById("mensaje").textContent =
            "Stock suficiente.";
    }
}

function agregarPlantas() {
    let cantidad = Number(document.getElementById("cantidad").value);

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        alert("Ingresá una cantidad válida.");
        return;
    }

    stock += cantidad;
    actualizarStock();
}

function venderPlantas() {
    let cantidad = Number(document.getElementById("cantidad").value);

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        alert("Ingresá una cantidad válida.");
        return;
    }

    if (cantidad > stock) {
        alert("No hay suficientes plantas.");
        return;
    }

    stock -= cantidad;
    actualizarStock();
}

actualizarStock();
