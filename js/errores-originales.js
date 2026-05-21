// ===============================
// VALIDADOR ACADÉMICO COMUNITARIO
// Archivo corregido: js/app.js
// ===============================

const form = document.getElementById("formRegistro");
const tabla = document.getElementById("tablaRegistros");
const panelMensajes = document.getElementById("panelMensajes");

let registros = [];

// ===============================
// VALIDAR REGISTRO
// ===============================
function validarRegistro(evento) {

    evento.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();

    const correo = document.getElementById("correo").value.trim();

    const edad = parseInt(document.getElementById("edad").value);

    const nota = parseFloat(document.getElementById("nota").value);

    const asistencia = parseInt(document.getElementById("asistencia").value);

    // ===============================
    // VALIDACIÓN NOMBRE
    // ===============================
    if (nombre.length < 3) {
        mostrarMensaje("El nombre debe tener mínimo 3 caracteres", "error");
        return;
    }

    // ===============================
    // VALIDACIÓN CORREO
    // ===============================
    if (!correo.includes("@") || !correo.includes(".")) {
        mostrarMensaje("Correo electrónico inválido", "error");
        return;
    }

    // ===============================
    // VALIDACIÓN EDAD
    // ===============================
    if (edad < 12) {
        mostrarMensaje("La edad mínima es 12 años", "error");
        return;
    }

    // ===============================
    // VALIDACIÓN NOTA
    // ===============================
    if (nota < 0 || nota > 5) {
        mostrarMensaje("La nota debe estar entre 0 y 5", "error");
        return;
    }

    // ===============================
    // VALIDACIÓN ASISTENCIA
    // ===============================
    if (asistencia < 0 || asistencia > 100) {
        mostrarMensaje("La asistencia debe estar entre 0 y 100", "error");
        return;
    }

    // ===============================
    // ESTADO ACADÉMICO
    // ===============================
    let estado = "Aprobado";

    if (nota < 3 || asistencia < 70) {
        estado = "No aprobado";
    }

    // ===============================
    // CREAR REGISTRO
    // ===============================
    const registro = {
        nombre,
        correo,
        edad,
        nota,
        asistencia,
        estado
    };

    registros.push(registro);

    agregarTabla(registro);

    mostrarMensaje("Registro agregado correctamente", "exito");

    form.reset();

    actualizarResumen();
}

// ===============================
// AGREGAR A TABLA
// ===============================
function agregarTabla(registro) {

    const fila = document.createElement("tr");

    fila.innerHTML = `
        <td>${registro.nombre}</td>
        <td>${registro.correo}</td>
        <td>${registro.edad}</td>
        <td>${registro.nota}</td>
        <td>${registro.asistencia}%</td>
        <td>${registro.estado}</td>
    `;

    tabla.appendChild(fila);
}

// ===============================
// MOSTRAR MENSAJES
// ===============================
function mostrarMensaje(texto, tipo) {

    panelMensajes.textContent = texto;

    panelMensajes.classList.remove("error", "exito");

    panelMensajes.classList.add(tipo);
}

// ===============================
// ACTUALIZAR RESUMEN
// ===============================
function actualizarResumen() {

    let aprobados = 0;
    let noAprobados = 0;

    for (let i = 0; i < registros.length; i++) {

        if (registros[i].estado === "No aprobado") {
            noAprobados++;
        } else {
            aprobados++;
        }
    }

    console.log("Aprobados:", aprobados);
    console.log("No aprobados:", noAprobados);
}

// ===============================
// EVENTO DEL FORMULARIO
// ===============================
form.addEventListener("submit", validarRegistro);