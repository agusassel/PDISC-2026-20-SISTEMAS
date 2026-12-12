
let prendas = JSON.parse(localStorage.getItem("prendas")) || [];

function mostrarPrendas() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    prendas.forEach((prenda, indice) => {
        let elemento = document.createElement("li");

        elemento.textContent =
            prenda.nombre + " - Talle: " + prenda.talle +
            " - Color: " + prenda.color + " ";

        let boton = document.createElement("button");
        boton.textContent = "Eliminar";
        boton.onclick = () => {
            prendas.splice(indice, 1);
            mostrarPrendas();
        };

        elemento.appendChild(boton);
        lista.appendChild(elemento);
    });

    localStorage.setItem("prendas", JSON.stringify(prendas));
}

function agregarPrenda() {
    let nombre = document.getElementById("prenda").value.trim();
    let talle = document.getElementById("talle").value.trim();
    let color = document.getElementById("color").value.trim();

    if (!nombre || !talle || !color) {
        alert("Completá todos los campos.");
        return;
    }

    prendas.push({ nombre, talle, color });

    document.getElementById("prenda").value = "";
    document.getElementById("talle").value = "";
    document.getElementById("color").value = "";

    mostrarPrendas();
}

mostrarPrendas();
