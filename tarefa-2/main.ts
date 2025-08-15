{
  class Contrato {
    DIAS_UTEIS_MES = 20;

    constructor(
      private titulo: string,
      private ganhoHora: number,
      private cargaHorariaDiaria: number
    ) {
      this.ganhoHora =
        typeof ganhoHora === "number" && ganhoHora > 0 ? ganhoHora : 0;
      this.cargaHorariaDiaria =
        typeof cargaHorariaDiaria === "number" && cargaHorariaDiaria > 0
          ? cargaHorariaDiaria
          : 0;
    }

    getTitulo() {
      return this.titulo;
    }

    calcularSalarioMensal(): number {
      return this.ganhoHora * this.cargaHorariaDiaria * this.DIAS_UTEIS_MES;
    }
  }

  class ContratoClt extends Contrato {
    constructor(ganhoHora: number, cargaHorariaDiaria: number) {
      super("CLT", ganhoHora, cargaHorariaDiaria);
    }
  }

  class ContratoPj extends Contrato {
    constructor(ganhoHora: number, cargaHorariaDiaria: number) {
      super("PJ", ganhoHora, cargaHorariaDiaria);
    }
  }

  class Estagio extends Contrato {
    constructor(ganhoHora: number, cargaHorariaDiaria: number) {
      super("Estagiário", ganhoHora, cargaHorariaDiaria);
    }
  }

  const funcionarioPj = new ContratoPj(30, 8);
  const funcionarioClt = new ContratoClt(24, 8);
  const funcionarioEstagiario = new Estagio(14, 4);

  console.log(
    `Sou ${funcionarioPj.getTitulo()} e meu salário líquido mensal é R$ ${funcionarioPj.calcularSalarioMensal()}`
  );
  console.log(
    `Sou ${funcionarioClt.getTitulo()} e meu salário líquido mensal é R$ ${funcionarioClt.calcularSalarioMensal()}`
  );
  console.log(
    `Sou ${funcionarioEstagiario.getTitulo()} e meu salário líquido mensal é R$ ${funcionarioEstagiario.calcularSalarioMensal()}`
  );
}
