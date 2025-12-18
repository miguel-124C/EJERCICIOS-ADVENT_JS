
export function drawTree(height: number, ornament: string, frequency: number): string {
  let tree = '';
  
  const setSpace = ( size: number ) => {
    let space = ''
    for (let i = 0; i < size; i++) {
      space += ' ';
    }
    
    return space;
  }
  
  let width = 1;
  let counter = 0;
  let frec = frequency;
  for (let i = 1; i <= height; i++) {
    tree += setSpace( height - i );
    for (let j = 0; j < width; j++) {
      counter++;
      tree += (frec == counter) ? ornament : '*';
      if (frec == counter) { frec += frequency;}
    }

    tree += '\n';
    width += 2;
  }

  tree += setSpace( height - 1 ) + '#';
  return tree
}

console.log(drawTree(5, 'o', 2))
// //     *
// //    o*o
// //   *o*o*
// //  o*o*o*o
// // *o*o*o*o*
// //     #

console.log(drawTree(3, '@', 3))
// //   *
// //  *@*
// // *@**@
// //   #

console.log(drawTree(4, '+', 1))
//    +
//   +++
//  +++++
// +++++++
//    #