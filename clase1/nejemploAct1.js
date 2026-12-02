const readlyneSync = require('readline-sync');

const nombre = readlyneSync.question("Ingrese su nombre: ");
let sumaNotas = 0;

for (let i = 1; i <= 3; i++) {
    let nota = parseFloat(readlyneSync.question(`Ingrese la nota ${i}: `));
    sumaNotas = sumaNotas + nota;
}

const promedio = sumaNotas / 3;

console.log(`El promedio de ${nombre} es: ${promedio}`);