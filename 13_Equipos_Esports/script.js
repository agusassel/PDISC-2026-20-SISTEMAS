
let equipos = JSON.parse(localStorage.getItem("equiposEsports")) || [];

function mostrarEquipos() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    equipos.forEach((equipo, indice) => {
        let elemento = document.createElement("li");

        elemento.textContent =
            equipo.nombre + " - Integrantes: " + equipo.integrantes + " ";

        let boton = document.createElement("button");
        boton.textContent = "Eliminar";

        boton.onclick = () => {
            equipos.splice(indice, 1);
            mostrarEquipos();
        };

        elemento.appendChild(boton);
        lista.appendChild(elemento);
    });

    localStorage.setItem("equiposEsports", JSON.stringify(equipos));
}

function agregarEquipo() {
    let nombre = document.getElementById("equipo").value.trim();
    let integrantes = Number(document.getElementById("integrantes").value);

    if (!nombre || !Number.isInteger(integrantes) || integrantes <= 0) {
        alert("Completá correctamente los datos.");
        return;
    }

    equipos.push({ nombre, integrantes });

    document.getElementById("equipo").value = "";
    document.getElementById("integrantes").value = "";

    mostrarEquipos();
}

mostrarEquipos();
