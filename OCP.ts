{
  interface IBatedeira {
    bater: () => void;
  }

  class BatedeiraGlobo implements IBatedeira {
    bater() {
      console.log("Com esse batedor eu posso fazer sorvete!");
    }
  }

  class BatedeiraLeque implements IBatedeira {
    bater() {
      console.log("Com esse batedor eu posso fazer biscoito!");
    }
  }

  class BatedeiraGancho implements IBatedeira {
    bater() {
      console.log("Com esse batedor eu posso fazer pão!");
    }
  }

  class Batedeira {
    private batedeira: IBatedeira;

    constructor(batedeira: IBatedeira) {
      this.batedeira = batedeira;
    }

    bater() {
      this.batedeira.bater();
    }
  }

  const batederiaGlobo = new BatedeiraGancho();
  const batedeira = new Batedeira(batederiaGlobo);
  batedeira.bater();
}
