class Veiculo {
  #diaria;

  constructor(marca, modelo, diaria) {
    this.marca = marca;
    this.modelo = modelo;
    this.#diaria = diaria;
  }

  getDiaria() {
    return this.#diaria;
  }

  descricao() {
    return `${this.marca} ${this.modelo}`;
  }

  calcularAluguel(dias) {
    return this.#diaria * dias;
  }
}

class Carro extends Veiculo {
  constructor(marca, modelo, diaria, portas) {
    super(marca, modelo, diaria);
    this.portas = portas;
  }

  descricao() {
    return `Carro: ${super.descricao()} - ${this.portas} portas`;
  }

  
  calcularAluguel(dias) {
    return this.getDiaria() * dias * 1.10;
  }
}

class Moto extends Veiculo {
  constructor(marca, modelo, diaria, cilindradas) {
    super(marca, modelo, diaria);
    this.cilindradas = cilindradas;
  }

  descricao() {
    return `Moto: ${super.descricao()} - ${this.cilindradas}cc`;
  }

  
  calcularAluguel(dias) {
    return this.getDiaria() * dias * 0.85;
  }
}

class Locadora {
  constructor() {
    this.veiculos = [];
  }

  adicionarVeiculo(veiculo) {
    this.veiculos.push(veiculo);
  }

  listarVeiculos() {
    console.log("=== Veículos da locadora ===");
    for (const veiculo of this.veiculos) {
      console.log(veiculo.descricao());
    }
  }

  calcularTotal(dias) {
    let total = 0;
    for (const veiculo of this.veiculos) {
      total += veiculo.calcularAluguel(dias);
    }
    return total;
  }
}

const carro = new Carro("Roenigssegg", "Regera", 1000, 4);
const moto = new Moto("Triumph", "Trident 600", 500, 250);

const locadora = new Locadora();
locadora.adicionarVeiculo(carro);
locadora.adicionarVeiculo(moto);


locadora.listarVeiculos();


console.log("\n=== Aluguel por 3 dias ===");
console.log(`${carro.descricao()}: R$ ${carro.calcularAluguel(3).toFixed(2)}`);
console.log(`${moto.descricao()}: R$ ${moto.calcularAluguel(3).toFixed(2)}`);


console.log(`\nTotal da locadora (3 dias): R$ ${locadora.calcularTotal(3).toFixed(2)}`);