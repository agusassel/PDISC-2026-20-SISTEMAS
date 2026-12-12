
let alumnos = JSON.parse(localStorage.getItem("asistenciaDanza")) || [];

function mostrarAlumnos() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    alumnos.forEach((alumno, indice) => {
        let elemento = document.createElement("li");

        elemento.textContent =
            alumno.nombre + " - " +
            (alumno.presente ? "Presente" : "Ausente") + " ";

        let boton = document.createElement("button");
        boton.textContent = alumno.presente ? "Marcar ausente" : "Marcar presente";

        boton.onclick = () => {
            alumnos[indice].presente = !alumnos[indice].presente;
            mostrarAlumnos();
        };

        elemento.appendChild(boton);
        lista.appendChild(elemento);
    });

    localStorage.setItem("asistenciaDanza", JSON.stringify(alumnos));
}

function agregarAlumno() {
    let nombre = document.getElementById("nombre").value.trim();

    if (nombre === "") {
        alert("Ingresá el nombre del alumno.");
        return;
    }

    alumnos.push({
        nombre: nombre,
        presente: false
    });

    document.getElementById("nombre").value = "";
    mostrarAlumnos();
}

mostrarAlumnos();
