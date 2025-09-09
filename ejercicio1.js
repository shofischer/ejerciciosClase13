/*Ejercicio 1: Área de un triángulo (función declarada) (Ejercicio entrevista)
Crea una función declarada llamada calcularAreaTriangulo que reciba dos
parámetros: la base y la altura de un triángulo. La función debe devolver el
área del triángulo.
Pista: Usa la fórmula: (base * altura) / 2*/
const prompt = require('prompt-sync')();

let base = parseFloat(prompt("Ingrese la base del triángulo: "));
let altura = parseFloat(prompt("Ingrese la altura del triángulo: "));

function calcularAreaTriangulo(base, altura) {
    return (base * altura) / 2;
}

let area = calcularAreaTriangulo(base, altura);
console.log("El área del triángulo es: " + area);
