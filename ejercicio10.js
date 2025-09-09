/*Ejercicio 10: Factorial de un número (Ejercicio entrevista)
Crea una función expresada llamada calcularFactorial que reciba un número
y devuelva su factorial.
Fórmula del factorial: n! = n * (n - 1) * (n - 2) * ... * 1*/

const prompt = require('prompt-sync')();

let calcularFactorial = function(numero) {
    if (numero < 0) {
        return "El factorial no está definido para números negativos.";
    } else if (numero === 0) {
        return 1;
    } else {
        let resultado = 1;
        for (let i = 1; i <= numero; i++) {
            resultado *= i;
        }
        return resultado;
    }
}

let numero = parseInt(prompt("Ingrese un número: "));
console.log(calcularFactorial(numero));