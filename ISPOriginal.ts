{
  interface Cozinheiro {
    fazerPratoPrincipal(): string;
    fazerSobremesa(): string;
  }

  class ChefMestreCozinha implements Cozinheiro {
    fazerPratoPrincipal(): string {
      return "Salmão grelhado ao molho de limão siciliano com risoto de ervas frescas";
    }
    fazerSobremesa(): string {
      return "Tiramisù de frutas vermelhas com calda de framboesa";
    }
  }
  class ChefApenasDoces implements Cozinheiro {
    fazerPratoPrincipal(): string {
      throw new Error("Faço apenas pratos doces");
    }
    fazerSobremesa(): string {
      return "Taça de morangos com chantilly e crocante de amêndoas";
    }
  }

  const chefeMesteCozinha = new ChefMestreCozinha();
  const chefApenasDoces = new ChefApenasDoces();

  console.log(chefeMesteCozinha.fazerPratoPrincipal());
  console.log(chefeMesteCozinha.fazerSobremesa());
  console.log(chefApenasDoces.fazerPratoPrincipal());
  console.log(chefApenasDoces.fazerSobremesa());
}
