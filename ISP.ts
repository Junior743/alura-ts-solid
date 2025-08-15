{
  interface Cozinheiro {
    fazerPratoPrincipal(): string;
  }

  interface Confeiteiro {
    fazerSobremesa(): string;
  }

  class ChefMestreCozinha implements Cozinheiro, Confeiteiro {
    fazerPratoPrincipal(): string {
      return "Salmão grelhado ao molho de limão siciliano com risoto de ervas frescas";
    }
    fazerSobremesa(): string {
      return "Tiramisù de frutas vermelhas com calda de framboesa";
    }
  }
  class ChefeConfeiteiro implements Confeiteiro {
    fazerSobremesa(): string {
      return "Taça de morangos com chantilly e crocante de amêndoas";
    }
  }

  const chefeMesteCozinha = new ChefMestreCozinha();
  const chefeConfeiteiro = new ChefeConfeiteiro();

  console.log(chefeMesteCozinha.fazerPratoPrincipal());
  console.log(chefeMesteCozinha.fazerSobremesa());
  console.log(chefeConfeiteiro.fazerSobremesa());
}
