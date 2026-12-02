const readlyneSync = require('readline-sync');

const peso = parseFloat(readlyneSync.question("Ingrese su peso: "));
const altura = parseFloat(readlyneSync.question("Ingrese su altura: "));

function indiceMasaCorporal (peso, altura) {
    imc = peso / (altura * altura);

    if (imc < 18.5) {
        return "Bajo de peso";
    } else if (imc >= 18.5 && imc <= 24.9) {
        return "Normal"
    } else if (imc >= 25 && imc <= 29.9) {
        return "Sobrepeso";
    } else if (imc >= 30) {
        return "Obeso";
    } else {
        return "Ingrese valores validos";
    }
}

console.log("El estado de tu cuerpo segun tu imc es: " + indiceMasaCorporal(peso, altura));