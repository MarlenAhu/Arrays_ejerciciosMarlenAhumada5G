const espadas = [20, 60, 45, 80, 90, 30];
const Numpod = espadas.reduce((contador, espada) => espada > 50 ? contador + 1 : contador, 0);
console.log(Numpod);