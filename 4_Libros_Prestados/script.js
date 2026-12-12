
let libros = JSON.parse(localStorage.getItem("librosPrestados")) || [];

function mostrarLibros() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    libros.forEach((libro, indice) => {
        let elemento = document.createElement("li");
        elemento.textContent = libro + " ";

        let boton = document.createElement("button");
        boton.textContent = "Devolver";

        boton.onclick = function() {
            libros.splice(indice, 1);
            mostrarLibros();
        };

        elemento.appendChild(boton);
        lista.appendChild(elemento);
    });

    localStorage.setItem("librosPrestados", JSON.stringify(libros));
}

function prestarLibro() {
    let libro = document.getElementById("libro").value.trim();

    if (libro === "") {
        alert("Ingresá el nombre del libro.");
        return;
    }

    libros.push(libro);
    document.getElementById("libro").value = "";
    mostrarLibros();
}

mostrarLibros();
