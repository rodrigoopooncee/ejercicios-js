/*Ejercicio 8

Buscar la palabra más larga Completa la función que tomando un array de strings como argumento devuelva el más largo, en caso de que dos strings tenga la misma longitud deberá devolver el primero.

Puedes usar este array para probar tu función:*/

const avengers = ['Hulk', 'Thor', 'IronMan', 'Captain A.', 'Spiderman', 'Captain M.'];
function findLongestWord(avengers) {
  for (let i = 0; i < avengers.length; i++) {
    let longestWord = avengers[0];
    if (avengers[i].length > longestWord.length) {
      longestWord = avengers[i];
    }  
    }  return longestWord;
}
