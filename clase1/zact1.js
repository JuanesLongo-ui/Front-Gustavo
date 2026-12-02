// Pedir la contra desde consola

const readlyneSync = require('readline-sync');
const contrasena = readlyneSync.question("Ingrese la contrasena: ");

function contrasenaValida (contrasena) {
    if (contrasena === "2Fj(jjbFsuj" || contrasena === "eoZiugBf&g9") {
        return true;
    } else {
        return false;
    }
}

console.log("contrasena: " + contrasenaValida(contrasena));
