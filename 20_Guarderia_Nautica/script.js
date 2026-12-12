
let lanchas = JSON.parse(localStorage.getItem("lanchasDentro")) || [];

function actualizar() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    lanchas.forEach(lancha => {
        let elemento = document.createElement("li");
        elemento.textContent = lancha;
        lista.appendChild(elemento);
    });

    document.getElementById("dentro").textContent = lanchas.length;

    localStorage.setItem("lanchasDentro", JSON.stringify(lanchas));
}

function ingresar() {
    let nombre = document.getElementById("nombre").value.trim();
    let mensaje = document.getElementById("mensaje");

    if (nombre === "") {
        mensaje.textContent = "Ingresá la matrícula o nombre de la lancha.";
        return;
    }

    let existe = lanchas.some(
        lancha => lancha.toLowerCase() === nombre.toLowerCase()
    );

    if (existe) {
        mensaje.textContent = "Esta lancha ya se encuentra dentro.";
        return;
    }

    lanchas.push(nombre);
    document.getElementById("nombre").value = "";

    mensaje.textContent = "Ingreso registrado correctamente.";
    actualizar();
}

function retirar() {
    let nombre = document.getElementById("nombre").value.trim();
    let mensaje = document.getElementById("mensaje");

    if (nombre === "") {
        mensaje.textContent = "Ingresá la matrícula o nombre de la lancha.";
        return;
    }

    let indice = lanchas.findIndex(
        lancha => lancha.toLowerCase() === nombre.toLowerCase()
    );

    if (indice === -1) {
        mensaje.textContent = "La lancha no se encuentra dentro.";
        return;
    }

    lanchas.splice(indice, 1);
    document.getElementById("nombre").value = "";

    mensaje.textContent = "Salida registrada correctamente.";
    actualizar();
}

actualizar();
