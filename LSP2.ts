{
  class CozinheiroPai {
    fazerLanche(): string {
      return "X-Burguer";
    }
  }

  class CozinheiraFilha extends CozinheiroPai {
    fazerLanche(): string {
      return super.fazerLanche() + " mais caprichado";
    }

    fazerSuco(): string {
      return "Preparando um suco bem refrescante";
    }
  }

  const cozinheiroPai = new CozinheiroPai();
  console.log(cozinheiroPai.fazerLanche()); // Saída: X-Burguer

  const cozinheiraFilha = new CozinheiraFilha();
  console.log(cozinheiraFilha.fazerLanche()); // Saída: X-Burguer mais caprichado
}
