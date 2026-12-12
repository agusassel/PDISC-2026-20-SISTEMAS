
let barricas = JSON.parse(localStorage.getItem("barricas")) || {
    llenas: 10,
    vacias: 5
};

function actualizar() {
    document.getElementById("llenas").textContent = barricas.llenas;
    document.getElementById("vacias").textContent = barricas.vacias;

    localStorage.setItem("barricas", JSON.stringify(barricas));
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

function llenar() {
    let cantidad = obtenerCantidad();
    if (cantidad === null) return;

    if (cantidad > barricas.vacias) {
        document.getElementById("mensaje").textContent =
            "No hay suficientes barricas vacías.";
        return;
    }

    barricas.vacias -= cantidad;
    barricas.llenas += cantidad;
    actualizar();

    document.getElementById("mensaje").textContent =
        "Llenado registrado correctamente.";
}

function vaciar() {
    let cantidad = obtenerCantidad();
    if (cantidad === null) return;

    if (cantidad > barricas.llenas) {
        document.getElementById("mensaje").textContent =
            "No hay suficientes barricas llenas.";
        return;
    }

    barricas.llenas -= cantidad;
    barricas.vacias += cantidad;
    actualizar();

    document.getElementById("mensaje").textContent =
        "Vaciado registrado correctamente.";
}

actualizar();
