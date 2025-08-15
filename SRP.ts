class OrganizadorMesa {
  organizar() {
    console.log("Organizando as mesas...");
  }
}

class Cozinheiro {
  cozinhar() {
    console.log("Preparando o prato principal");
  }
}

class Garcom {
  anotar() {
    console.log("Anotando o pedido...");
  }
}

class Limpeza {
  limpar() {
    console.log("Limpando o local...");
  }
}

class Doceiro {
  prepararSobremesa() {
    console.log("Fazendo as sobremesas...");
  }
}

class Cumin {
  servirBebida() {
    console.log("Servindo as bebidas...");
  }
}

{
  class Restaurante {
    private organizadorMesa: OrganizadorMesa;
    private cozinheiro: Cozinheiro;
    private garcom: Garcom;
    private limpeza: Limpeza;
    private doceiro: Doceiro;
    private cumin: Cumin;

    constructor() {
      this.organizadorMesa = new OrganizadorMesa();
      this.cozinheiro = new Cozinheiro();
      this.garcom = new Garcom();
      this.limpeza = new Limpeza();
      this.doceiro = new Doceiro();
      this.cumin = new Cumin();
    }

    iniciar() {
      this.organizadorMesa.organizar();
      this.cozinheiro.cozinhar();
      this.garcom.anotar();
      this.limpeza.limpar();
      this.doceiro.prepararSobremesa();
      this.cumin.servirBebida();
    }
  }

  const restaurante = new Restaurante();
  restaurante.iniciar();
}
