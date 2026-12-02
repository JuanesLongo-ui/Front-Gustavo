// Variables y constantes

let nombre = "Ana";
let edad = 18;
const programa = "ADSO";

nombre = "Ana María";
edad = edad + 1;

console.log(nombre, edad, programa);

// Tipos de dato

let nombre1 = "Carlos";
let nota = "4.6";
let aprobado = true;
let temas = ["HTML", "CSS", "JS"];
let aprendiz = {
    nombre: "Carlos",
    nota: 4.6
}

console.log(nombre1, nota, aprobado, temas,aprendiz);

// Operadores lóogicos

let nota1 = 4.6;
let nota2 = 3.8;
let promedio = (nota1 + nota2) / 2;
let aprueba = promedio >= 3.5;

console.log("Promedio:", promedio);
console.log("Aprueba:", aprueba);


// Estructuras de control (toma de desiciones)

let nota3 = 4.6;

if (nota3 >= 4.5) {
    console.log("Desempeño superior");
} else if (nota3 >= 3.5) {
    console.log("Aprobado");
} else {
    console.log("Debe mejorar");
}

// Ciclos For, For of y While

let aprendices = ["Ana", "Carlos", "Juan",];

for (let  i = 0; i < aprendices.length; i++) {
    console.log(`Aprendiz ${i + 1}: ${aprendices[i]}`); 
}

for (aprendiz of aprendices) {
    console.log(`Aprendiz: ${aprendiz}`);
}

// Funciones y Procedimientos
//las funciones si retornan algo al flujo principla, los procedimientos no

//
// Funcion, retorna algo
//

function calcularPromedioFun (nota1, nota2, nota3) {
    let resultado = (nota1 + nota2 + nota3) / 3;
    return resultado;
}

// tengo que darle una variable al valor que me reotna la funcion

let promedioFun = calcularPromedioFun(4.0, 4.0, 4.0);
console.log("Promedio calculado con la función:", promedioFun);

//
// Procedimiento, no retorna nada
//

function calcularPromedioPro (nota1, nota2, nota3) {
    let resultado = (nota1 + nota2 + nota3) / 3;
    console.log("El promedio calculado con el procedimiento: ", resultado);
}

calcularPromedioPro(5.0, 5.0, 5.0);

// Arreglos y objetos

let aprendizSena = {
    nombre: "Ana",
    ficha: "3408813",
    nota: 4.6
};

let grupoAprendices = [
    {nombre: "Laura", ficha: "3408813", nota1: 4.6, nota2: 4.0, nota3: 3.5},
    {nombre: "Carlos", ficha: "3408814", nota1: 3.8, nota2: 4.0, nota3: 4.5},
    {nombre: "Juan", ficha: "3408815", nota1: 4.0, nota2: 4.0, nota3: 4.0}
]

console.log(aprendizSena.nombre);
console.log(grupoAprendices[0].nota1);

// Promedio de el arreglo, llamo el procedimiento y accedo a cada una de las notas por el item

calcularPromedioPro(grupoAprendices[0].nota1, grupoAprendices[0].nota2, grupoAprendices[0].nota3);

for (let i = 1; i < grupoAprendices.length; i++) {
    console.log("El estudiante: " +grupoAprendices[i].nombre, "con promedio: ");
    calcularPromedioPro(grupoAprendices[i].nota1, grupoAprendices[i].nota2, grupoAprendices[i].nota3);
}

// Con el for of

for (aprendiz of grupoAprendices) {
    console.log(`Aprendiz: ${aprendiz.nombre}, Notas: ${aprendiz.nota1}, ${aprendiz.nota2}, ${aprendiz.nota3}`);
}
