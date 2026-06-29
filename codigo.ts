interface Alumno {
    nombre:string;
    media:number;
    centro:string;
}

let alumno1:Alumno = {nombre:"Luis Lopez", media:7, centro: "IES Moncloa"};
let alumno2:Alumno = {nombre:"Laura Perez", media:8.5, centro: "IES Cuatro Caminos"};

console.log(alumno1);

class Producto {
    constructor(nombre:string){}

    comprar(unidades:number):number{return unidades}
    vender(unidades:number):number{return unidades}
}

let camisa:Producto=new Producto("Camisa verde");
camisa.comprar(10);

class Persona{
    private nombre:string="";
    protected apellido:string="";
    public edad:number=0
}