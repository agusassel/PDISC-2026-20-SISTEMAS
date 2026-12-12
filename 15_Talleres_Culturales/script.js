
let inscripciones = JSON.parse(localStorage.getItem("inscripciones")) || [];

function mostrar() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    inscripciones.forEach((persona, indice) => {
        let elemento = document.createElement("li");

        elemento.textContent =
            persona.nombre + " - Taller: " + persona.taller + " ";

        let boton = document.createElement("button");
        boton.textContent = "Cancelar inscripción";

        boton.onclick = () => {
            inscripciones.splice(indice, 1);
            mostrar();
        };

        elemento.appendChild(boton);
        lista.appendChild(elemento);
    });

    localStorage.setItem("inscripciones", JSON.stringify(inscripciones));
}

function inscribir() {
    let nombre = document.getElementById("nombre").value.trim();
    let taller = document.getElementById("taller").value;

    if (!nombre || !taller) {
        alert("Completá todos los campos.");
        return;
    }

    inscripciones.push({ nombre, taller });

    document.getElementById("nombre").value = "";
    document.getElementById("taller").value = "";

    mostrar();
}

mostrar();
