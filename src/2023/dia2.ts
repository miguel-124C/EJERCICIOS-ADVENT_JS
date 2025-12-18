// ?En el taller de Santa, los elfos tienen una lista de regalos que desean fabricar y un conjunto limitado de materiales.

// ?Los regalos son cadenas de texto y los materiales son caracteres. Tu tarea es escribir una función que, dada una lista de regalos y los materiales disponibles, devuelva una lista de los regalos que se pueden fabricar.

// ?Un regalo se puede fabricar si contamos con todos los materiales necesarios para fabricarlo.


function manufacture(gifts: string[], materials: string): string[]{
    let giftsCanMade    : string[] = [];
    let hasMade         : boolean = true;

    gifts.forEach( giftsToMade => {
        giftsToMade.split('').forEach( letterGifts => {
            if (hasMade) {
                hasMade = materials.includes(letterGifts);
            }
        });

        if (hasMade) giftsCanMade.push(giftsToMade);
        hasMade = true;
    });

    return giftsCanMade;
}


//Pruebas
const gifts = ['tren', 'oso', 'pelota']
const materials = 'tronesa';

console.log(manufacture(gifts, materials));// ["tren", "oso"]
// 'tren' SÍ porque sus letras están en 'tronesa'
// 'oso' SÍ porque sus letras están en 'tronesa'
// 'pelota' NO porque sus letras NO están en 'tronesa'



const gifts1 = ['juego', 'puzzle']
const materials1 = 'jlepuz'

console.log(manufacture(gifts1, materials1));// ["puzzle"]

const gifts2 = ['libro', 'ps5']
const materials2 = 'psli'

console.log(manufacture(gifts2, materials2));// []