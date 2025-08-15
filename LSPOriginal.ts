enum EForma {
  quadrado = 1,
  circulo = 2,
}

class Forma {
  constructor(
    public tipo: EForma,
    public lado?: number,
    public raio?: number
  ) {}
}

class Quadrado extends Forma {
  constructor(lado: number) {
    super(EForma.quadrado, lado);
  }
}

class Circulo extends Forma {
  constructor(raio: number) {
    super(EForma.circulo, undefined, raio);
  }
}

function calcularArea(forma: Forma): number | undefined {
  if (
    forma.tipo === EForma.quadrado &&
    forma.lado &&
    typeof forma.lado === "number"
  )
    return forma.lado * forma.lado;
  else if (
    forma.tipo === EForma.circulo &&
    forma.raio &&
    typeof forma.raio === "number"
  )
    return 3.14 * (forma.raio * forma.raio);
  else return undefined;
}

const quadrado = new Quadrado(2);
const circulo = new Circulo(2);
console.log(calcularArea(quadrado));
console.log(calcularArea(circulo));
