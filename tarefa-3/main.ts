{
  interface IFuncionario {
    nome: string;
    cargaHoraria: number;
    trabalha(): void;
  }

  // sinceramente, não vejo proposito nesta classe IFuncionarioVoluntario, pois não é reaproveitada
  interface IFuncionarioEfetivo extends IFuncionario {
    salario: number;
    calculaSalarioLiquido(): number;
    calculaParticipacaoDeLucros(lucro: number): number;
  }

  // sinceramente, não vejo proposito nesta class IFuncionarioVoluntario, pois não é reaproveitada
  interface IFuncionarioVoluntario extends IFuncionario {
    orientador: IFuncionario;
    escreveRelatorio(): void;
  }

  class FuncionarioEfetivo implements IFuncionarioEfetivo {
    constructor(
      public nome: string,
      public cargaHoraria: number,
      public salario: number
    ) {}

    trabalha(): void {
      console.log(
        `Me chamo ${this.nome} e eu trabalho ${this.cargaHoraria} horas por semana`
      );
    }

    calculaSalarioLiquido(): number {
      const TAXA_DESCONTO = 0.2;
      const desconto = this.salario * TAXA_DESCONTO;
      return this.salario - desconto;
    }

    calculaParticipacaoDeLucros(lucro: number): number {
      return lucro * this.salario;
    }
  }

  class FuncionarioVoluntario implements IFuncionarioVoluntario {
    constructor(
      public nome: string,
      public cargaHoraria: number,
      public orientador: IFuncionario
    ) {}

    trabalha(): void {
      console.log(
        `Me chamo ${this.nome} e eu pesquiso ${this.cargaHoraria} horas por semana para cumprir na minha graduação`
      );
    }

    escreveRelatorio(): void {
      console.log(
        `Me chamo ${this.nome} e eu escrevo relatórios para o meu orientador ${this.orientador.nome}`
      );
    }
  }

  const funcionarioEfetivo: FuncionarioEfetivo = new FuncionarioEfetivo(
    "João",
    40,
    2400
  );
  const funcionarioVoluntario: FuncionarioVoluntario =
    new FuncionarioVoluntario("Enzo", 20, funcionarioEfetivo);

  //Efetivo
  console.log("nome:", funcionarioEfetivo.nome);
  console.log("salário bruto:", funcionarioEfetivo.salario);
  console.log("salário líquido:", funcionarioEfetivo.calculaSalarioLiquido());
  console.log(
    "salário com PL:",
    funcionarioEfetivo.calculaParticipacaoDeLucros(2.5),
    "\n"
  );

  //Voluntário
  console.log("nome:", funcionarioVoluntario.nome);
  funcionarioVoluntario.escreveRelatorio();
}
