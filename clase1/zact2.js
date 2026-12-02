const readlyneSync = require('readline-sync');

const edad = parseInt(readlyneSync.question("Ingrese su edad: "));
const ingresos = parseInt(readlyneSync.question("Ingrese sus ingresos: "));

let ingresosImp = 0;

function calcularImpuestos (edad, ingresos){
    if (edad >= 18 && ingresos >= 1000) {
        ingresosImp = ingresos * 0.40;
        return ingresosImp;
    } else {
        return 0;
    }
}

console.log("el impuesto de su salario es: " + calcularImpuestos(edad, ingresos));