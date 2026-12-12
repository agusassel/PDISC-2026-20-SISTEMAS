
let zapatillas = JSON.parse(localStorage.getItem("zapatillas")) || [];

function mostrar() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    zapatillas.forEach((producto, indice) => {
        let elemento = document.createElement("li");

        elemento.textContent =
            producto.modelo + " - Talle " + producto.talle +
            " - Cantidad: " + producto.cantidad + " ";

        let boton = document.createElement("button");
        boton.textContent = "Eliminar";

        boton.onclick = () => {
            zapatillas.splice(indice, 1);
            mostrar();
        };

        elemento.appendChild(boton);
        lista.appendChild(elemento);
    });

    localStorage.setItem("zapatillas", JSON.stringify(zapatillas));
}

function agregar() {
    let modelo = document.getElementById("modelo").value.trim();
    let talle = Number(document.getElementById("talle").value);
    let cantidad = Number(document.getElementById("cantidad").value);

    if (!modelo || !Number.isInteger(talle) || talle <= 0 ||
        !Number.isInteger(cantidad) || cantidad <= 0) {
        alert("Ingresá datos válidos.");
        return;
    }

    let existente = zapatillas.find(p =>
        p.modelo.toLowerCase() === modelo.toLowerCase() &&
        p.talle === talle
    );

    if (existente) {
        existente.cantidad += cantidad;
    } else {
        zapatillas.push({ modelo, talle, cantidad });
    }

    document.getElementById("modelo").value = "";
    document.getElementById("talle").value = "";
    document.getElementById("cantidad").value = "";

    mostrar();
}

mostrar();
