// ===============================================
// Proyecto: Aplicación de Consola
// Módulo 3 - Fundamentos de JavaScript
// Autor: Francisco Javier Carroza Valdes
// ===============================================

// -------------------------------
// Datos de la aplicación
// -------------------------------

const cursos = [
    "JavaScript",
    "HTML",
    "CSS",
    "Vue.js",
    "React",
    "Node.js"
];

const estudiantes = [
    { id: 1, nombre: "Ana", edad: 22 },
    { id: 2, nombre: "Carlos", edad: 25 },
    { id: 3, nombre: "María", edad: 20 }
];

const usuario = {
    nombre: "Francisco",
    curso: "Fundamentos de JavaScript",

    mostrarInformacion() {
        console.log("Usuario:", this.nombre);
        console.log("Curso:", this.curso);
    }
};

// -------------------------------
// Función principal
// -------------------------------

function main() {

    let salir = false;

    while (!salir) {

        const opcion = mostrarMenu();

        switch (opcion) {

            case "1":
                alert("Calculadora (Próximamente)");
                break;

            case "2":
                alert("Lista de cursos (Próximamente)");
                break;

            case "3":
                alert("Filtrar cursos (Próximamente)");
                break;

            case "4":
                alert("Gestión de estudiantes (Próximamente)");
                break;

            case "5":
                alert("Información del usuario (Próximamente)");
                break;

            case "6":
                alert("Gracias por utilizar la aplicación.");
                salir = true;
                break;

            default:
                alert("Opción inválida.");
        }

    }

}

// -------------------------------
// Menú principal
// -------------------------------

function mostrarMenu() {

    return prompt(
`=========================================
APLICACIÓN DE CONSOLA - MÓDULO 3
=========================================

1. Calculadora

2. Ver cursos

3. Filtrar cursos

4. Gestión de estudiantes

5. Información del usuario

6. Salir

Seleccione una opción:`
    );

}

// -------------------------------
// Inicio del programa
// -------------------------------

main();