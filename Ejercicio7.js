/*Ejercicio 7

Completa la función que tomando dos números como argumento devuelva el más alto.*/

function getMaxNumber(numberOne , numberTwo) {
  if (numberOne > numberTwo) {
    return numberOne;
  } else if (numberTwo > numberOne) {
    return numberTwo;
  } else {
    return "Los números son iguales";
  }
}
