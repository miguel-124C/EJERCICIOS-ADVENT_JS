/**
 * @param {string} code - The code to decipher
 * @returns {string} The deciphered PIN
 */
export function decodeSantaPin(code: string): string | null {
  const patternPin = /^(\[\d[+-]*\])(\[\d[+-]*\]|\[<\]){3}$/
  if ( !patternPin.test( code ) ) return null;

  const codes = code.slice(1, -1).split('][');

  const operation = ( actions: string[] ) => {
    const [ digit, ...signs ] = actions;
    if( digit == '<' ) return null;

    const operationValue = signs.reduce((acc, curr) =>{
      acc += ( curr === '+' ) ? 1 : -1;
      return acc
    }, Number(digit));

    return (( operationValue % 10) + 10) % 10;
  }

  let codePinFinish = '';
  codes.forEach((value)=>{
    const numberValue = operation( value.split('') );

    codePinFinish += ( numberValue == null )
      ? codePinFinish.at(-1)
      : numberValue;
  });

  return codePinFinish
}

console.log(decodeSantaPin('[1++][2-][3+][<]'))
// "3144"

console.log(decodeSantaPin('[9+][0-][4][<]'))
// "0944"

console.log(decodeSantaPin('[1+][2-]'))
// null (solo 2 dígitos)