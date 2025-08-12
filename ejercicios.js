// Ejercicio 1 - Edad para conducir
function ejercicio1() {
    let edad = prompt("Introduce tu edad:");
    if (isNaN(edad)) {
        alert("Edad no válida");
    } else if (Number(edad) >= 18) {
        alert("Ya puedes conducir");
    } else {
        alert("No puedes conducir aún");
    }
}

// Ejercicio 2 - Calificación según nota
function ejercicio2() {
let nota = prompt("Introduce una nota del 0 al 10:");
if (isNaN(nota)) {
    alert("Introduce un número válido");
} else {
    nota = Number(nota);
    if (nota < 0 || nota > 10) {
alert("Número erróneo");
    } else if (nota <= 2) {
alert("Muy deficiente");
    } else if (nota <= 4) {
alert("Insuficiente");
    } else if (nota <= 6) {
alert("Suficiente");
    } else if (nota === 7) {
alert("Bien");
    } else if (nota <= 9) {
alert("Notable");
    } else {
alert("Sobresaliente");
    }
}
}

// Ejercicio 3 - Concatenar cadenas
function ejercicio3() {
let resultado = "";
do {
let texto = prompt("Introduce una cadena:");
if (texto !== null) resultado += texto + "-";
} while (confirm("¿Deseas continuar?"));
alert("Resultado: " + resultado.slice(0, -1));
}

// Ejercicio 4 - Sumar números
function ejercicio4() {
let suma = 0;
do {
    let entrada = prompt("Introduce un número:");
    if (entrada === null) break;
    if (isNaN(entrada)) {
alert("No es un número");
    } else {
suma += Number(entrada);
    }
} while (true);
alert("Suma total: " + suma);
}

// Ejercicio 5 - Letra del DNI
function ejercicio5() {
const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
do {
    let dni = prompt("Introduce tu número de DNI:");
    if (dni === null) break;
    if (!/^\d+$/.test(dni) || dni < 0 || dni > 99999999) {
alert("Número inválido");
    } else {
let letra = letras[dni % 23];
alert("La letra del DNI es: " + letra);
    }
} while (true);
}

// Ejercicio 6 - Pirámide del 1 al 30
function ejercicio6() {
for (let i = 1; i <= 30; i++) {
    console.log(String(i).repeat(i));
}
}

// Ejercicio 7 - Pirámide inversa
function ejercicio7() {
let num = prompt("Introduce un número (máx 50):");
if (!isNaN(num) && num <= 50) {
    for (let i = num; i >= 1; i--) {
console.log(String(i).repeat(i));
    }
}
}

// Ejercicio 8 - Pirámide ascendente
function ejercicio8() {
let limite = prompt("Número máximo (≤ 50):");
if (!isNaN(limite) && limite <= 50) {
    for (let i = 1; i <= limite; i++) {
let fila = "";
for (let j = 1; j <= i; j++) {
        fila += j;
}
console.log(fila);
    }
}
}

// Ejercicio 9 - Múltiplos y líneas
function ejercicio9() {
for (let i = 1; i <= 500; i++) {
    let mensaje = i;
    if (i % 4 === 0) mensaje += " (Múltiplo de 4)";
    if (i % 9 === 0) mensaje += " (Múltiplo de 9)";
    console.log(mensaje);
    if (i % 5 === 0) console.log("—————————————————————");
}
}

// Ejercicio 10 - Tabla descendente
function ejercicio10() {
let filas = prompt("Número de filas:");
let columnas = prompt("Número de columnas:");
if (!isNaN(filas) && !isNaN(columnas)) {
    let total = filas * columnas;
    let tabla = "";
    for (let i = 0; i < filas; i++) {
let fila = "";
for (let j = 0; j < columnas; j++) {
        fila += (total--) + "\t";
}
tabla += fila + "\n";
    }
    console.log(tabla);
}
}

// Ejercicio 11 - Edad mayor
function ejercicio11() {
let nombres = [], edades = [];
for (let i = 0; i < 3; i++) {
    nombres[i] = prompt(`Nombre ${i + 1}:`);
    edades[i] = Number(prompt(`Edad de ${nombres[i]}:`));
}
let mayor = Math.max(...edades);
let index = edades.indexOf(mayor);
alert(`El mayor es ${nombres[index]} con ${mayor} años`);
}

// Ejercicio 12 - Número aleatorio
function ejercicio12() {
  let aleatorio = Math.floor(Math.random() * 99) + 1;
alert("Número aleatorio: " + aleatorio);
}

// Ejercicio 13 - Mayúsculas
function ejercicio13() {
let texto = prompt("Introduce un texto:");
alert(texto.toUpperCase());
}

// Ejercicio 14 - Separar con guiones
function ejercicio14() {
let cadena = prompt("Introduce una cadena:");
let resultado = "";
for (let char of cadena) {
    resultado += char + "-";
}
alert(resultado.slice(0, -1));
}

// Ejercicio 15 - Contar vocales
function ejercicio15() {
let texto = prompt("Introduce un texto:");
let contador = 0;
for (let char of texto.toLowerCase()) {
    if ("aeiou".includes(char)) contador++;
}
alert("Número de vocales: " + contador);
}

// Ejercicio 16 - Texto al revés
function ejercicio16() {
let cadena = prompt("Introduce una cadena:");
alert(cadena.split("").reverse().join(""));
}

// Ejercicio 17 - Primera vocal
function ejercicio17() {
let texto = prompt("Introduce un texto:");
let pos = -1;
for (let i = 0; i < texto.length; i++) {
    if ("aeiouAEIOU".includes(texto[i])) {
pos = i;
break;
    }
}
if (pos !== -1) {
    alert(`La vocal '${texto[pos]}' está en la posición ${pos}`);
} else {
    alert("No se encontró vocal");
}
}