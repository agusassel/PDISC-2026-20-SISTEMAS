
let socios = JSON.parse(localStorage.getItem("sociosAjedrez")) || [];

function mostrarSocios() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    socios.forEach((socio, indice) => {
        let elemento = document.createElement("li");

        elemento.textContent =
            socio.nombre + " - " + socio.nivel +
            " - Cuota: " + (socio.pagada ? "Pagada" : "Pendiente") + " ";

        let boton = document.createElement("button");
        boton.textContent = socio.pagada ? "Marcar pendiente" : "Pagar cuota";

        boton.onclick = () => {
            socios[indice].pagada = !socios[indice].pagada;
            mostrarSocios();
        };

        elemento.appendChild(boton);
        lista.appendChild(elemento);
    });

    localStorage.setItem("sociosAjedrez", JSON.stringify(socios));
}

function agregarSocio() {
    let nombre = document.getElementById("nombre").value.trim();
    let nivel = document.getElementById("nivel").value;

    if (!nombre || !nivel) {
        alert("Completá todos los campos.");
        return;
    }

    socios.push({
        nombre: nombre,
        nivel: nivel,
        pagada: false
    });

    document.getElementById("nombre").value = "";
    document.getElementById("nivel").value = "";

    mostrarSocios();
}

mostrarSocios();
