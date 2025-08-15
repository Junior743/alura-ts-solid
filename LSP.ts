{
  abstract class Forma {
    abstract calcularArea(): number;
  }

  class Quadrado extends Forma {
    constructor(private lado: number) {
      super();
    }

    calcularArea(): number {
      return this.lado * this.lado;
    }
  }

  class Circulo extends Forma {
    constructor(private raio: number) {
      super();
    }

    calcularArea(): number {
      return 3.14 * (this.raio * this.raio);
    }
  }

  const quadrado = new Quadrado(2);
  const circulo = new Circulo(2);
  console.log(quadrado.calcularArea());
  console.log(circulo.calcularArea());
}
