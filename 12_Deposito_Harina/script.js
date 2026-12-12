
let ingresos = JSON.parse(localStorage.getItem("ingresosHarina")) || [];

function mostrarIngresos() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    let total = 0;

    ingresos.forEach(ingreso => {
        total += ingreso.cantidad;

        let elemento = document.createElement("li");
        elemento.textContent =
            ingreso.fecha + " - " + ingreso.cantidad + " kg";

        lista.appendChild(elemento);
    });

    document.getElementById("total").textContent = total;
    localStorage.setItem("ingresosHarina", JSON.stringify(ingresos));
}

function registrarIngreso() {
    let cantidad = Number(document.getElementById("cantidad").value);

    if (!Number.isFinite(cantidad) || cantidad <= 0) {
        alert("Ingresá una cantidad válida.");
        return;
    }

    ingresos.push({
        cantidad: cantidad,
        fecha: new Date().toLocaleDateString("es-AR")
    });

    document.getElementById("cantidad").value = "";
    mostrarIngresos();
}

mostrarIngresos();
