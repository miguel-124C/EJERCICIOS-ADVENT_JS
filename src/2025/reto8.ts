export function findUniqueToy(toy: string): string {
  let firstLetter = '';
  // console.log(letters)

  for (let i = 0; i < toy.length; i++) {
    const value = toy.at(i)!.toLowerCase();
    const exists = toy.toLowerCase().includes( value, i + 1 );
    // console.log(exists)
    if (!exists) {
      firstLetter = toy.at(i)!;
      break;
    }
  }

  return firstLetter
}

console.log(findUniqueToy('Gift')) // 'G'
// ℹ️ La G es la primera letra que no se repite
// y la devolvemos tal y como aparece

console.log(findUniqueToy('sS')) // ''
// ℹ️ Las letras se repiten, ya que no diferencia mayúsculas

console.log(findUniqueToy('reindeeR')) // 'i'
// ℹ️ La r se repite (aunque sea en mayúscula)
// y la e también, así que la primera es la 'i'

// Más casos:
console.log(findUniqueToy('AaBbCc')) // ''
console.log(findUniqueToy('abcDEF')) // 'a'
console.log(findUniqueToy('aAaAaAF')) // 'F'
console.log(findUniqueToy('sTreSS')) // 'T'
console.log(findUniqueToy('z')) // 'z'