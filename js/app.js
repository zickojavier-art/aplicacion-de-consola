// ===============================================
// Proyecto: Aplicación de Consola
// Módulo 3 - Fundamentos de JavaScript
// Autor: Francisco Javier Carroza Valdes
// ===============================================

// ===============================================
// DATOS DE LA APLICACIÓN
// ===============================================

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
        console.log("===== INFORMACIÓN DEL USUARIO =====");
        console.log("Nombre:", this.nombre);
        console.log("Curso:", this.curso);
    }
};

// ===============================================
// FUNCIÓN PRINCIPAL
// ===============================================

function main() {

    let salir = false;

    while (!salir) {

        const opcion = mostrarMenu();

        switch (opcion) {

            case "1":
                calculadora();
                break;

            case "2":
                mostrarCursos();
                break;

            case "3":
                filtrarCursos();
                break;

            case "4":
                gestionEstudiantes();
                break;

            case "5":
                usuario.mostrarInformacion();
                 alert("Revisa la consola para ver la información del usuario.");
                break;

            case "6":
                alert("Gracias por utilizar la aplicación.");
                salir = true;
                break;

            default:
                alert("Opción inválida. Intente nuevamente.");

        }

    }

}

// ===============================================
// MENÚ PRINCIPAL
// ===============================================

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

// ===============================================
// OPERACIONES MATEMÁTICAS
// ===============================================

function sumar(numero1, numero2) {

    return numero1 + numero2;

}

function restar(numero1, numero2) {

    return numero1 - numero2;

}

function multiplicar(numero1, numero2) {

    return numero1 * numero2;

}

function dividir(numero1, numero2) {

    if (numero2 === 0) {

        return "No es posible dividir por cero.";

    }

    return numero1 / numero2;

}

// ===============================================
// MÓDULO CALCULADORA
// ===============================================

// ===============================================
// MÓDULO CALCULADORA
// ===============================================

function calculadora() {

    console.clear();

    console.log("======================================");
    console.log("           CALCULADORA");
    console.log("======================================");

    const numero1 = Number(prompt("Ingrese el primer número:"));
    const numero2 = Number(prompt("Ingrese el segundo número:"));

    if (isNaN(numero1) || isNaN(numero2)) {

        alert("Debe ingresar únicamente números.");

        return;

    }

    // Operaciones utilizando funciones

    const suma = sumar(numero1, numero2);
    const resta = restar(numero1, numero2);
    const multiplicacion = multiplicar(numero1, numero2);
    const division = dividir(numero1, numero2);

    // Mostrar resultados

    console.log("Primer número: " + numero1);
    console.log("Segundo número: " + numero2);

    console.log("--------------------------------------");

    console.log("Suma: " + suma);
    console.log("Resta: " + resta);
    console.log("Multiplicación: " + multiplicacion);
    console.log("División: " + division);

    console.log("--------------------------------------");

    // Ejemplo de IF

    if (suma > 10) {

        console.log("La suma es mayor que 10");

    }

    // Ejemplo de IF / ELSE

    if (multiplicacion > 20) {

        console.log("La multiplicación es mayor que 20");

    } else {

        console.log("La multiplicación no es mayor que 20");

    }

    // Ejemplo de SWITCH

    switch (division) {

        case 0:
            console.log("La división es igual a 0");
            break;

        case 2:
            console.log("La división es igual a 2");
            break;

        case 4:
            console.log("La división es igual a 4");
            break;

        default:
            console.log("La división no es igual a 0, 2 ni 4");

    }

    console.log("======================================");

    alert("Operaciones realizadas. Revisa la consola.");

}
// ===============================================
// MÓDULO CURSOS
// ===============================================

function mostrarCursos() {

    let volver = false;

    while (!volver) {

        const opcion = prompt(
`=================================
        CURSOS
=================================

1. Mostrar cursos con FOR

2. Mostrar cursos con WHILE

3. Mostrar cursos con forEach

4. Volver

Seleccione una opción:`
        );

        switch (opcion) {

            case "1":
                recorrerConFor();
                break;

            case "2":
                recorrerConWhile();
                break;

            case "3":
                recorrerConForEach();
                break;

            case "4":
                volver = true;
                break;

            default:
                alert("Opción inválida.");

        }

    }

}

// ===============================================
// RECORRER CON FOR
// ===============================================

function recorrerConFor() {

    console.clear();

    console.log("===== RECORRIDO CON FOR =====");

    for (let i = 0; i < cursos.length; i++) {

        console.log((i + 1) + ". " + cursos[i]);

    }

    alert("Revisa la consola del navegador.");

}

// ===============================================
// RECORRER CON WHILE
// ===============================================

function recorrerConWhile() {

    console.clear();

    console.log("===== RECORRIDO CON WHILE =====");

    let i = 0;

    while (i < cursos.length) {

        console.log((i + 1) + ". " + cursos[i]);

        i++;

    }

    alert("Revisa la consola del navegador.");

}

// ===============================================
// RECORRER CON FOREACH
// ===============================================

function recorrerConForEach() {

    console.clear();

    console.log("===== RECORRIDO CON forEach =====");

    cursos.forEach(function(curso, indice){

        console.log((indice + 1) + ". " + curso);

    });

    alert("Revisa la consola del navegador.");

}

// ===============================================
// MÓDULO FILTRAR CURSOS
// ===============================================

/*
    Este módulo permite filtrar los cursos
    utilizando el método filter() de dos formas:
    1. Buscar por una palabra o letra.
    2. Filtrar por cantidad mínima de caracteres.
*/

function filtrarCursos() {

    let volver = false;

    while (!volver) {

        const opcion = prompt(
`=================================
      FILTRAR CURSOS
=================================

1. Buscar por palabra o letra

2. Filtrar por cantidad de l    etras

3. Volver

Seleccione una opción:`
        );

        switch (opcion) {

            case "1":
                filtrarPorTexto();
                break;

            case "2":
                filtrarPorCantidadLetras();
                break;

            case "3":
                volver = true;
                break;

            default:
                alert("Opción inválida.");

        }

    }

}
// ===============================================
// FILTRAR POR TEXTO
// ===============================================

/*
    Busca cursos que contengan una letra
    o una palabra escrita por el usuario.
*/

function filtrarPorTexto() {

    console.clear();

    const texto = prompt("Ingrese una palabra o una letra:").toLowerCase();

    const resultado = cursos.filter(function(curso) {

        return curso.toLowerCase().includes(texto);

    });

    console.log("===== RESULTADOS =====");

    if (resultado.length === 0) {

        console.log("No se encontraron cursos.");

    } else {

        resultado.forEach(function(curso, indice) {

            console.log((indice + 1) + ". " + curso);

        });

    }

    alert("Revisa la consola.");

}
// ===============================================
// FILTRAR POR CANTIDAD DE LETRAS
// ===============================================

/*
    Muestra los cursos cuyo nombre tenga
    una cantidad mínima de caracteres.
*/

function filtrarPorCantidadLetras() {

    console.clear();

    const cantidad = Number(prompt("Mostrar cursos con más de cuántas letras?"));

    if (isNaN(cantidad)) {

        alert("Debe ingresar un número.");

        return;

    }

    const resultado = cursos.filter(function(curso) {

        return curso.length > cantidad;

    });

    console.log("===== RESULTADOS =====");

    if (resultado.length === 0) {

        console.log("No existen cursos con esa cantidad de letras.");

    } else {

        resultado.forEach(function(curso, indice) {

            console.log((indice + 1) + ". " + curso);

        });

    }

    alert("Revisa la consola.");

}
// ===============================================
// MÓDULO GESTIÓN DE ESTUDIANTES
// ===============================================

/*
    Este módulo permite recorrer un arreglo
    de objetos utilizando los métodos
    forEach() y map().
*/

function gestionEstudiantes() {

    let volver = false;

    while (!volver) {

        const opcion = prompt(
`=================================
   GESTIÓN DE ESTUDIANTES
=================================

1. Mostrar todos los estudiantes

2. Mostrar solo los nombres

3. Volver

Seleccione una opción:`
        );

        switch (opcion) {

            case "1":
                mostrarEstudiantes();
                break;

            case "2":
                mostrarNombresEstudiantes();
                break;

            case "3":
                volver = true;
                break;

            default:
                alert("Opción inválida.");

        }

    }

}

// ===============================================
// MOSTRAR ESTUDIANTES (forEach)
// ===============================================

/*
    Recorre el arreglo de estudiantes utilizando
    el método forEach() y muestra toda su información.
*/

function mostrarEstudiantes() {

    console.clear();

    console.log("===== LISTA DE ESTUDIANTES =====");

    estudiantes.forEach(function(estudiante) {

        console.log(
            "ID: " + estudiante.id +
            " | Nombre: " + estudiante.nombre +
            " | Edad: " + estudiante.edad + " años"
        );

    });

    alert("Revisa la consola.");

}

// ===============================================
// MOSTRAR NOMBRES (map)
// ===============================================

/*
    Utiliza map() para obtener únicamente
    los nombres de los estudiantes.
*/

function mostrarNombresEstudiantes() {

    console.clear();

    console.log("===== NOMBRES DE ESTUDIANTES =====");

    const nombres = estudiantes.map(function(estudiante) {

        return estudiante.nombre;

    });

    nombres.forEach(function(nombre, indice) {

        console.log((indice + 1) + ". " + nombre);

    });

    alert("Revisa la consola.");

}
// ===============================================
// INICIO DEL PROGRAMA
// ===============================================

main();