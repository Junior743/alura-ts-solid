{
  interface Batedor {
    bater(): void;
  }

  class BatedorGlobo implements Batedor {
    bater() {
      console.log("Com esse batedor eu posso fazer sorvete!");
    }
  }

  class BatedorLeque implements Batedor {
    bater() {
      console.log("Com esse batedor eu posso fazer biscoito!");
    }
  }

  class BatedorGancho implements Batedor {
    bater() {
      console.log("Com esse batedor eu posso fazer pão!");
    }
  }

  class Maquina {
    batedor: BatedorGancho;

    constructor() {
      this.batedor = new BatedorGancho();
    }

    bater(): string {
      return `Só bato os ingredientes com o batedor gancho!`;
    }
  }
}
