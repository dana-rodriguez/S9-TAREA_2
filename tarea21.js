//<<-------------------------------------------------------BLOQUE #1 EJERICIOS CON OBEJOS SIMPLE------------------------------------------------------->>

//<--Contar caracteres del nombre de un empleado--> 
function longitud(empleado) {
    let nombre = empleado.nombre;
    let lon = 0;
        for (let i = 0; i < nombre.length; i++) {
    lon++
}
return lon;
}
let emp1 = { nombre: "Ana", edad: 30 };
let len = longitud(emp1);
console.log("La longitud de: ", emp1.nombre, "es",emp1.nombre.length );
console.log("La longitud de: ", emp1.nombre,"es",len);

//<-- Contar apariciones de una vocal en el nombre de un producto-->
function contadorVocal(producto,vocal) {
    let nombre = producto.nombre;
    let cv = 0;
    for (let i = 0; i < nombre.length; i++) {
if (nombre[i]==vocal) {
cv++
}
}
return cv;
}
let prod = { nombre: "Coca Cola", precio: 3 };
let cv = contadorVocal(prod,"o");
console.log("El número de vocales 'o' en ", prod.nombre, "es", cv);

//<--Invertir el nombre de una persona-->
function reverse(persona) {
    let nombre = persona.nombre;
    let invertido = "";
    let lon = nombre.length-1;
    for (let i = lon; i >=0; i--) {
        invertido= invertido+nombre[i]
}
return invertido;
}
let persona={nombre:"Carlos",edad:25};
persona.nombre=reverse(persona);
console.log("Nombre invertido:",persona);

//<--Comparar longitudes de nombres entre dos empleados-->
function CompararNombresEmpleados(empleado1, empleado2, propiedad) {
    let texto1 = empleado1[propiedad]
    let texto2 = empleado2[propiedad]
    let con1 = 0, con2  = 0
    
    for (let i = 0; i < texto1.length; i++) {
        con1++
    }
    
    for (let i = 0; i < texto2.length; i++) {
        con2++
    }
    if (con1 > con2) {
        console.log("El " + propiedad, " con mayor longitud es : " + texto1)
        return con1
    } 
    else { 
        console.log("El " + propiedad + " con mayor longitud es: " + texto2)
        return con2 
    }
} 
let empleado1 = {nombre: "Maria", edad: 28};
let empleado2= {nombre: "Guillermo", edad: 35};
let resultado = CompararNombresEmpleados(empleado1, empleado2, "nombre")
console.log("Con una longitud de: " + resultado, "caracteres")

//<--Obtener iniciales del cargo de un empleado-->
function inicialesRango (empleado) {
    let palabras = empleado.cargo.split(" ")
    let iniciales= " "
    for (let i=0; i<palabras.length; i++) {
        iniciales += palabras [i][0].toUpperCase()+"."
    }
    return iniciales
}
let empleado = {"cargo": "Director General Académico"}
let ini = inicialesRango(empleado)
console.log("Las iniciales del rango son:" + ini ) 

//<<---------------------------------------------BLOQUE #2 OBJETOS EN LISTAS (VERSIÓN CON ARREGLOS DE OBJETOS)--------------------------------------------->>

//<--Contar caracteres en nombres de varios empleados-->
function longitudArreglos (empleados) {
        for (let i = 0; i < empleados.length; i++) {
        let emp = empleados[i];
        let lon = longitud(emp);
        console.log("La longitud de: ", emp.nombre, "es", lon);
    }
} 
let empleados = [
    {nombre: "Ana", edad: 17},
    {nombre: "Luis", edad: 20},
    {nombre: "Carla", edad: 35},
    {nombre: "José", edad: 15},
    {nombre: "Marta", edad: 18}
]
let lonArreglos = longitudArreglos(empleados)

//<--Contar vocales en nombres de empleados-->
function contarVocalesArreglos (empleados1, vocal) {
    for (let i = 0; i < empleados1.length; i++){
        let em = empleados1[i]
        let vc = contadorVocal(em, vocal)
        console.log("La cantidad de veces que aparece '" + vocal + "' en " + em.nombre + " es " + vc);
    }

}
let empleados1 = [
    {nombre: "Andrea"},
    {nombre: "Marcos"},
    {nombre: "Lucía"}
]
let vocaArreglos = contarVocalesArreglos (empleados1, "a") 

//<--Invertir los nombres de empleados-->
function invertirArreglos (empleados2) {
    for (let i = 0; i < empleados2.length; i++){
        let em2 = empleados2[i]
        let re = reverse (em2) 
        console.log("Nombre invertido de : " + em2.nombre, "es : " + re)
    }
}
let empleados2 = [
    {nombre: "Luis"},
    {nombre: "Carmen"},
    {nombre: "Pedro"},
]
let reveArreglos = invertirArreglos (empleados2)

//<--Comparar longitudes de ciudades de residencia-->
function compararArreglos (empleados3) {
    for (let i = 0; i < empleados3.length - 1; i++){
    let em3 = empleados3[i];
    let emp3 = empleados3[i + 1];
        let comp = CompararNombresEmpleados (em3, emp3, "ciudad")
        console.log("Comparando " + em3.ciudad + " y " + emp3.ciudad + ": longitud mayor = " + comp)
} 
}
let empleados3  = [
    {"nombre": "Carlos", "ciudad": "Milagro"},
    {"nombre": "Andrea", "ciudad": "Guayaquil"},
    {"nombre": "José", "ciudad": "Quito"}
]
let comArreglos = compararArreglos (empleados3) 

function inicialesArreglos (empleados4) {
    for (let i = 0; i < empleados4.length; i++) {
        let em4 = empleados4[i]
        let inic = inicialesRango(em4)
        console.log ("Las iniciales de : " + em4.cargo, "son : "+  inic)
    }
}
let empleados5 = [
    { cargo: "Director General Académico" },
    { cargo: "Jefe de Laboratorio" },
    { cargo: "Asistente Administrativo" }
];

for (let i = 0; i < empleados5.length; i++) {
    let palabras = empleados5[i].cargo.split(" ");
    let iniciales = "";

    for (let j = 0; j < palabras.length; j++) {
        iniciales += palabras[j][0].toUpperCase() + ".";
    }

    console.log(`${empleados5[i].cargo} → ${iniciales}`);
}
let empleados6 = [
    { nombre: "Ana", nota: 65 },
    { nombre: "Luis", nota: 80 },
    { nombre: "Carla", nota: 90 },
    { nombre: "José", nota: 50 },
    { nombre: "Marta", nota: 75 }
];

let suma = 0;
let contador = 0;

for (let i = 0; i < empleados6.length; i++) {
    if (empleados6[i].nota >= 70) {
        suma += empleados6[i].nota;
        contador++;
    }
}

let promedio = suma / contador;
console.log(`Promedio de notas ≥ 70: ${promedio.toFixed(2)}`);

let empleados7 = [
    { nombre: "Ana", edad: 22 },
    { nombre: "Luis", edad: -5 },
    { nombre: "Carla", edad: 0 }
];

let invalidas = 0;

for (let i = 0; i < empleados7.length; i++) {
    if (empleados7[i].edad <= 0) {
        invalidas++;
    }
}

console.log(`Cantidad de edades inválidas: ${invalidas}`);

let empleados8 = [
    { nombre: "Ana", edad: 17 },
    { nombre: "Luis", edad: 20 },
    { nombre: "Carla", edad: 35 },
    { nombre: "José", edad: 15 },
    { nombre: "Marta", edad: 18 }
];

let sumaMayores = 0, contMayores = 0;
let sumaMenores = 0, contMenores = 0;

for (let i = 0; i < empleados8.length; i++) {
    let edad = empleados8[i].edad;
    if (edad >= 18) {
        sumaMayores += edad;
        contMayores++;
    } else {
        sumaMenores += edad;
        contMenores++;
    }
}

let promMayores = sumaMayores / contMayores;
let promMenores = sumaMenores / contMenores;

console.log(`Promedio de mayores: ${promMayores.toFixed(2)}`);
console.log(`Promedio de menores: ${promMenores.toFixed(2)}`);


let empleado8= { nombre: "Luis", salario: 300 };

console.log(`Tabla del salario (${empleado.salario}):`);
for (let i = 1; i <= 10; i++) {
    console.log(`${empleado.salario} × ${i} = ${empleado.salario * i}`);
}


let empleados9 = [
    { nombre: "Ana", salario: 450 },
    { nombre: "Luis", salario: 500 },
    { nombre: "Carla", salario: 625 },
    { nombre: "José", salario: 800 },
    { nombre: "Marta", salario: 705 }
];

let sumaPares = 0, contPares = 0;
let sumaImpares = 0, contImpares = 0;

for (let i = 0; i < empleados9.length; i++) {
    let salario = empleados9[i].salario;

    if (salario % 2 === 0) {
        sumaPares += salario;
        contPares++;
    } else {
        sumaImpares += salario;
        contImpares++;
    }
}

let promPares = sumaPares / contPares;
let promImpares = sumaImpares / contImpares;

console.log(`Promedio de salarios pares: ${promPares.toFixed(2)}`);
console.log(`Promedio de salarios impares: ${promImpares.toFixed(2)}`);
