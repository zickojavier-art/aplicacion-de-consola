// ======================================
// Evaluación Módulo 3
// Fundamentos de JavaScript
// Autor: Francisco Javier Carroza Valdes
// ======================================

console.clear();

console.log("======================================");
console.log(" CALCULADORA - MÓDULO 3 ");
console.log("======================================");

// --------------------------------------
// Solicitar datos al usuario
// --------------------------------------

const numero1 = Number(prompt("Ingrese el primer número:"));
const numero2 = Number(prompt("Ingrese el segundo número:"));

// --------------------------------------
// Validación
// --------------------------------------

if (isNaN(numero1) || isNaN(numero2)) {
    alert("Debe ingresar solamente números.");
    console.error("Error: se ingresó un valor no numérico.");
} else {

    // --------------------------------------
    // Funciones
    // --------------------------------------

    function sumar(a, b) {
        return a + b;
    }

    function restar(a, b) {
        return a - b;
    }

    function multiplicar(a, b) {
        return a * b;
    }

    function dividir(a, b) {
        if (b === 0) {
            return "No se puede dividir por cero.";
        }

        return a / b;
    }

    // --------------------------------------
    // Menú
    // --------------------------------------

    const opcion = prompt(
`Seleccione una operación:

1 - Sumar
2 - Restar
3 - Multiplicar
4 - Dividir`
    );

    let resultado;

    switch (opcion) {

        case "1":
            resultado = sumar(numero1, numero2);
            break;

        case "2":
            resultado = restar(numero1, numero2);
            break;

        case "3":
            resultado = multiplicar(numero1, numero2);
            break;

        case "4":
            resultado = dividir(numero1, numero2);
            break;

        default:
            resultado = "Opción inválida.";
    }

    console.log("------------------------------");
    console.log("Resultado:", resultado);
    console.log("------------------------------");

    alert("Resultado: " + resultado);

}