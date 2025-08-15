class Animal {
  fazerBarulho() {
    console.log("Animal fazendo barulho");
  }
}

class Cachorro extends Animal {
  fazerBarulho() {
    console.log("Cachorro latindo");
  }
}

const cachorro = new Cachorro();
cachorro.fazerBarulho(); // Saída: Cachorro latindo
