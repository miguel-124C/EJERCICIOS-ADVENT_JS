/**
 * @param {number} size - The size of the gift
 * @param {string} symbol - The symbol to draw
 * @returns {string} The gift drawn
 */
export function drawGift(size: number, symbol: string): string {
  if ( size < 2 ) return '';

  let gift = ''
  for ( let i = 0; i < size; i++ ) {
    for ( let j = 0; j < size; j++ ) {
      gift += ( i == 0 || i == size - 1 )
        ? `${symbol}`
        : ( j == 0 || j == size - 1 )
          ? `${symbol}`
          : ' ';
    }

    if ( !(i == size - 1) ) {
      gift += '\n';
    }
  }

  return gift
}

const g1 = drawGift(4, '*')
console.log(g1)
/*
 ****
 *  *
 *  *
 ****
 */

const g2 = drawGift(3, '#')
console.log(g2)
/*
###
# #
###
*/

const g3 = drawGift(2, '-')
console.log(g3)
/*
--
--
*/

const g4 = drawGift(1, '+')
console.log(g4)
// ""  pobre becario…