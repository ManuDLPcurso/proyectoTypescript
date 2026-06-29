"use strict";
let alumno1 = { nombre: "Luis Lopez", media: 7, centro: "IES Moncloa" };
let alumno2 = { nombre: "Laura Perez", media: 8.5, centro: "IES Cuatro Caminos" };
console.log(alumno1);
class Producto {
    constructor(nombre) { }
    comprar(unidades) { return unidades; }
    vender(unidades) { return unidades; }
}
let camisa = new Producto("Camisa verde");
camisa.comprar(10);

class Person {
    nombre = "";
    apellido = "";
    edad = 0;
}
