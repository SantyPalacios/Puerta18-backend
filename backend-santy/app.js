console.log ("Hola Mundo");

//operadores

let rndm = Math.random() * 100;
let rndmr = parseInt (rndm);
console.log (rndmr);

let brndm = rndmr >= 50;

//Condicionales 

if (brndm){
    console.log ("es mayor o igual a 50");
} else {
    console.log ("es menor a 50");
}

let num = Math.random() * 100;
let numr = parseInt (num);
console.log (numr);
if (numr % 2 == 0){
    console.log ("el numero " + numr + " es par");
} else {
    console.log ("el numero " + numr + " es impar")
}

//Funciones 

function sigma(n){
    let suma = 0;
    for (let i = 0; i <= n; i++){
        suma += i;
    }
    return suma;
}
console.log ("la suma total es: " + sigma(7));
console.log ("la suma total es: " + sigma(10));

let addArrow = (username, password) => {
    let result = false;
    if (username === "admin"){
        result = true
    } else if (username === "user" && password === "qweasd"){
       result = true
    }else {
        result = false
    }
    return result
}

console.log (addArrow("admin", "qweasd"));
console.log (addArrow("admin", "123456"));
console.log (addArrow("user", "qweasd"));
console.log (addArrow("user", "123456"));
console.log (addArrow("asd", "qweasd"));
console.log (addArrow("asd", "123456"));

//Metodos 

let nums = [1, 2, 3, 4, 5]
let cuadrados = nums.map (n => n * n);
console.log (cuadrados);

let people = [15,22,18,10,30];
let adultos = people.filter (age => age >= 18);
console.log (adultos);

let sales = [120, 85, 400,150]
let totalS = sales.reduce ((acc,num) => acc + num, 0);
console.log(totalS);

let names = ['Juan', 'Ana', 'Zoe', 'Carlos'];
names.sort();
console.log (names);

function calcularExpensas (expensas){
let total = expensas.reduce((total, persona) => total + persona.gasto, 0);
console.log("Total expensas:", total);
let promedio = total / expensas.length;
console.log("Promedio de expensas:", Math.round(promedio));
for (let persona of expensas){
    if (persona.gasto > promedio) {
        let dif = persona.gasto - promedio;
        console.log(persona.name + " puso " + Math.round(dif) + " de mas");
    } else if (persona.gasto == promedio){
        console.log(persona.name + " pago justo");
    } else {
        let dif = promedio - persona.gasto;
        console.log("a " + persona.name + " le falta poner " + Math.round(dif));
    }
}
}

function agregarYCalcular(expensas, persona) {
    expensas.push(persona);
    calcularExpensas(expensas);
}


let expensas = [{name: "Ana", gasto: 120}, {name: "Luis", gasto: 80}, {name: "Carla", gasto: 100}];
expensas.push({name: "Jorge", gasto: 60});
expensas.push({name: "Marta", gasto: 140}); 
agregarYCalcular(expensas, {name: "Sofia", gasto: 100});

// strings

// let text = "  JavaScript is awesome!  ";
// console.log (text);

// let fullName = "  juan perez  ";
// console.log (fullName.trim().toUpperCase());

// let email = "usuario@mail.com";
// console.log(email.includes("@") && email.endsWith(".com"))

// function vocals(word){
//     let count = 0;
//     let vocales = "aeiouáéíóúüAEIOUÁÉÍÓÚÜ";
//     for (let char of word){
//         if (vocales.includes (char)){
//             count++;
//         }
//     }
//     return count;
// }
// let word = "Programación";
// console.log(vocals(word));

// let user = "Lucía";
// let language = "JavaScript";
// console.log(`Hi ${user}, Welcome to the ${language} world.`);

// function isValidPassword(password){
//     let a = false;
//     let simbolos = "!@#$%^&*";
//     let Mayus = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//     let minus = "abcdefghijklmnopqrstuvwxyz";
//     let numeros = "0123456789";
//     if (password.length >= 8){
//         a = true;
//     }                                                     //no funciono asi
//     for (let b of Mayus){
//         if (password.includes (b)){
//             a = true; 
//         }else { a = false; 
//                 break}
//         }
//     for (let c of minus){
//     if (password.includes (c)){
//         a = true;} else { a = false; 
//                 break}
//     }
//     for (let d of numeros){
//         if (password.includes (d)){
//         a = true;}else { a = false; 
//                 break}
//     }
//     for (let e of simbolos){
//         if (password.includes (e)){
//         a = true; }
//     }
//     return a;
// }

// let pass = "My@assword";
// console.log(isValidPassword(pass));

function isValidPassword(password) {
    if (password.length < 8) {
        return false;
    }

    const simbolos = "!@#$%^&*";
    const Mayus = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const minus = "abcdefghijklmnopqrstuvwxyz";
    const numeros = "0123456789";

    let tieneMayus = false;
    let tieneMinus = false;
    let tieneNumero = false;
    let tieneSimbolo = false;

    for (let char of password) {
        if (Mayus.includes(char)) tieneMayus = true;
        if (minus.includes(char)) tieneMinus = true;
        if (numeros.includes(char)) tieneNumero = true;
        if (simbolos.includes(char)) tieneSimbolo = true;
    }

    return tieneMayus && tieneMinus && tieneNumero && tieneSimbolo;
}

let pass = "MyP@ssword123";
console.log(pass.length);
console.log(isValidPassword(pass)); // true

//Objetos y JSON 

let car = {brand: "Toyota",model: "Corolla",year: 2020};
console.log (`Mi auto es un ${car.brand} ${car.model} del ${car.year}`);

function getolder(person){
    return person.Edad + 1;
}

let person = {nombre: "Santiago", Edad: 24};
console.log (getolder(person));
