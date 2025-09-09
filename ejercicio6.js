/*Ejercicio 6: Convertir a minutos
Crea una función declarada llamada convertirHorasAMinutos que reciba un
número de horas como parámetro y devuelva el total en minutos.*/

function convertirHorasAMinutos(horas) {
    return horas * 60;
}
const prompt = require('prompt-sync')();

let horas = parseFloat(prompt("Ingrese la cantidad de horas: "));
console.log(horas + " horas son " + convertirHorasAMinutos(horas) + " minutos.");