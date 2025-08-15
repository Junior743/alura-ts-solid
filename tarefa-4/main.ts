{
  interface Pagamento {
    valor: number;
    pagar(): void;
  }

  class PagamentoCheque implements Pagamento {
    constructor(public valor: number) {}

    pagar(): void {
      console.log(`O pagamento de ${this.valor} será feito por cheque.`);
    }
  }

  class PagamentoDinheiro implements Pagamento {
    constructor(public valor: number) {}

    pagar(): void {
      console.log(`O pagamento de ${this.valor} será feito por dinheiro.`);
    }
  }

  class PagamentoPorPix implements Pagamento {
    constructor(public valor: number) {}

    pagar(): void {
      console.log(`O pagamento de ${this.valor} será feito por pix.`);
    }
  }

  class PagamentoPorBoleto implements Pagamento {
    constructor(public valor: number) {}

    pagar(): void {
      console.log(`O pagamento de ${this.valor} será feito por boleto.`);
    }
  }

  const pagamentoCheque = new PagamentoCheque(100);
  pagamentoCheque.pagar();

  const pagamentoDinheiro = new PagamentoDinheiro(200);
  pagamentoDinheiro.pagar();

  const pagamentoPix = new PagamentoPorPix(300);
  pagamentoPix.pagar();

  const pagamentoBoleto = new PagamentoPorBoleto(300);
  pagamentoBoleto.pagar();
}
