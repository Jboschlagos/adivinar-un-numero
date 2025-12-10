
//Dile al usuario que adivine un número entre 1 y 10
//Genera un número aleatorio entre 1 y 10

// Número secreto entre 1 y 10
const secreto = Math.floor(Math.random() * 10) + 1;

let intentos = 3;
let usados = [];

// Función para verificar si ya se usó un número
function yaUsado(numero, lista) {
    return lista.includes(numero);
}

while (intentos > 0) {

    let entrada = prompt(`Ingresa un número del 1 al 10. Intentos restantes: ${intentos}`);
    let numero = parseInt(entrada);

    // Validación de número
    if (isNaN(numero) || numero < 1 || numero > 10) {
        alert("Debes ingresar un número entre 1 y 10.");
        continue; // no gasta intento
    }

    // Verificar repetido
    if (yaUsado(numero, usados)) {
        alert("Ese número ya lo intentaste. Prueba con otro.");
        continue; // no gasta intento
    }

    // Guardar intento válido
    usados.push(numero);

    // Actualizar historial en pantalla
    document.getElementById("historial").innerHTML =
        "Intentos: " + usados.join(", ");

    // Verificar si acertó
    if (numero === secreto) {
        alert(`Adivinaste. El número era ${secreto}.`);
        break;
    } else {
        intentos--;
        if (intentos > 0) {
            alert("Incorrecto. Intenta otra vez.");
        }
    }
}

// Sin intentos restantes
if (intentos === 0) {
    alert(`Fallaste. El número era ${secreto}.`);
}

console.log("Número secreto:", secreto);
console.log("Intentos realizados:", usados);
