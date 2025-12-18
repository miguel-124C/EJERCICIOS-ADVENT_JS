type Glove = { hand: 'L' | 'R'; color: string }

export function matchGloves(gloves: Glove[]): string[] {
  let glovesPairs: string[] = [];
  let map = new Map<string, string[]>();

  gloves.forEach( g => {
    if ( !map.has(g.color) ) {
      map.set(g.color, [g.hand]);
    } else {
      let glove = map.get(g.color)!;
      glove.push(g.hand);

      const iL = glove.indexOf('L');
      const iR = glove.indexOf('R');
      if ( iL >= 0 && iR >= 0 ) {
        glovesPairs.push( g.color );

        glove[iL] = "";
        glove[iR] = "";
      }
    }
  })
  
  return glovesPairs;
}

const gloves : Glove[]= [
  { hand: 'L', color: 'red' },
  { hand: 'R', color: 'red' },
  { hand: 'R', color: 'green' },
  { hand: 'L', color: 'blue' },
  { hand: 'L', color: 'green' }
]

console.log(matchGloves(gloves))
// ["red", "green"]

const gloves2: Glove[] = [
  { hand: 'L', color: 'gold' },
  { hand: 'R', color: 'gold' },
  { hand: 'L', color: 'gold' },
  { hand: 'L', color: 'gold' },
  { hand: 'R', color: 'gold' }
]

console.log(matchGloves(gloves2))
// ["gold", "gold"]

const gloves3: Glove[] = [
  { hand: 'L', color: 'red' },
  { hand: 'R', color: 'green' },
  { hand: 'L', color: 'blue' }
]

console.log(matchGloves(gloves3))
// []

const gloves4: Glove[] = [
  { hand: 'L', color: 'green' },
  { hand: 'L', color: 'red' },
  { hand: 'R', color: 'red' },
  { hand: 'R', color: 'green' }
]

console.log(matchGloves(gloves4))
// ['red', 'green']