function calcular(x: number, y: number): number;
function calcular(x: number, y: number, z: number): number;
function calcular(x: number, y: number, z?: number): number {
  if (z !== undefined) {
    return x + y + z;
  }
  return x + y;
}

console.log(calcular(2, 3)); // Saída: 5
console.log(calcular(2, 3, 4)); // Saída: 9
