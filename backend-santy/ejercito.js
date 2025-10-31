console.log ("Hola Mundo");

function crearUnidad (tipo) {
    let dmgxtype = {piquero: 5, arquero: 10, caballero: 20};
    return {
        tipo,
        fuerza: dmgxtype[tipo]
    }
}

function crearEjercito (civilizacion){
    let inicio = {
        chinos: {piqueros:2, arqueros:25, caballeros:2},
        ingleses: {piqueros:10, arqueros:10, caballeros:10},
        bizantinos: {piqueros:5, arqueros:8, caballeros:15},
    };

    let unidades = [];
    let civ = inicio[civilizacion]
    let fuerzatotal = 0

    for (let i = 0; i < civ.piqueros; i++) unidades.push(crearUnidad("piquero"));
    for (let i = 0; i < civ.arqueros; i++) unidades.push(crearUnidad("arquero"));
    for (let i = 0; i < civ.caballeros; i++) unidades.push(crearUnidad("caballero"));

    for (let unidad of unidades) {
        fuerzatotal += unidad.fuerza;
    }

    return {
        civilizacion,
        oro:1000,
        unidades,
        fuerzatotal,
        historial: [],
    }
}

console.log(crearEjercito("chinos"));
console.log(crearEjercito("ingleses"))
console.log(crearEjercito("bizantinos"))