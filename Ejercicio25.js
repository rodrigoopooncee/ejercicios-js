/*Ejercicio 25

Usa un bucle para sumar el total de las ventas (sellCount) de todos los productos y mostrar 

por consola la media de ventas.*/

const products = [
  { name: "Funko Dr. Strange", sellCount: 10 },
  { name: "Mochila de protones: Ghostbusters", sellCount: 302 },
  { name: "Sable laser FX", sellCount: 23 },
  { name: "Varita de Voldemort", sellCount: 6 },
];

for (let i = 0, totalSales = 0; i < products.length; i++) {
  totalSales += products[i].sellCount;
  if (i === products.length - 1) {
    const averageSales = totalSales / products.length;
    console.log("Average Sales:", averageSales);
  }
}
