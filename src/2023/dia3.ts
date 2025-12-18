// En el taller de Santa, un elfo travieso ha estado jugando en la cadena de fabricación de regalos, añadiendo o eliminando un paso no planificado.

// Tienes la secuencia original de pasos en la fabricación original y la secuencia modificada modified que puede incluir un paso extra o faltar un paso.

// Tu tarea es escribir una función que identifique y devuelva el primer paso extra que se ha añadido o eliminado en la cadena de fabricación. Si no hay ninguna diferencia entre las secuencias, devuelve una cadena vacía.
function findNaughtyStep(original: string, modified: string) {
    if (original == modified) return '';
    if (!original) return modified[0];

    // true = elimino  false = añadio
    let isDeleted = (original.length > modified.length);
    for (let i = 0; i < (isDeleted ? original.length : modified.length); i++) {
        if (!original[i]) return modified[i];

        if (original[i] != modified[i]) {
            return (isDeleted) ? original[i] : modified[i];
        }
    }

}


const original = 'abcd'
const modified = 'abcde'
console.log(findNaughtyStep(original, modified));// 'e'

const original2 = 'stepfor'
const modified2 = 'stepor'
console.log(findNaughtyStep(original2, modified2));// 'f'

const original3 = 'abcde'
const modified3 = 'abcde'
console.log(findNaughtyStep(original3, modified3));// ''
console.log(findNaughtyStep('xxxx', 'xxoxx'));









// A tener en cuenta:

// Siempre habrá un paso de diferencia o ninguno.
// La modificación puede ocurrir en cualquier lugar de la cadena.
// La secuencia original puede estar vacía