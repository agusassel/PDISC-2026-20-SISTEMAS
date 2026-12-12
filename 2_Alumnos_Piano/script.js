
let alumnos = JSON.parse(localStorage.getItem("alumnosPiano")) || [];

function mostrarAlumnos() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    alumnos.forEach((alumno, indice) => {
        let elemento = document.createElement("li");
        elemento.textContent = alumno + " ";

        let boton = document.createElement("button");
        boton.textContent = "Eliminar";
        boton.onclick = () => eliminarAlumno(indice);

        elemento.appendChild(boton);
        lista.appendChild(elemento);
    });

    localStorage.setItem("alumnosPiano", JSON.stringify(alumnos));
}

function agregarAlumno() {
    let nombre = document.getElementById("nombre").value.trim();

    if (nombre === "") {
        alert("Ingresá el nombre del alumno.");
        return;
    }

    alumnos.push(nombre);
    document.getElementById("nombre").value = "";
    mostrarAlumnos();
}

function eliminarAlumno(indice) {
    alumnos.splice(indice, 1);
    mostrarAlumnos();
}

mostrarAlumnos();
