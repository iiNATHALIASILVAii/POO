// objeto literal - dados temporarios
const pessoa = { nome: "Rogério", idade: 27 };

// Criar uma classe
// class Veiculo: Isso define uma classe, que é como um "molde" ou um "projeto"
// para criar objetos. Pense nela como a planta de um carro.
// A partir dessa planta, você pode construir vários carros
class Veiculo {
  // metodo construtor
  constructor(marca, modelo, ano) {
    // Ele "constrói" o objeto, inicializando suas propriedades.
    // this se refere ao objeto que está sendo criado
    this.marca = marca; //Essa linha diz: "a propriedade marca deste novo objeto vai receber o valor que foi passado para o constructor
    this.modelo = modelo;
    this.ano = ano;

    // atributo privado para indicar se o veiculo esta ligado
    //  uma forma de dizer: "Cuidado, essa propriedade é interna da classe e deve ser manipulada apenas pelos seus métodos".
    this._ligado = false;
  }

  // Metodos
  // são como as "ações" que o objeto pode realizar.
  ligar() {
    this._ligado = true;
    console.log("O veiculo está ligado.");
  }

  desligar() {
    this._ligado = false;
    console.log("O veiculo está desligado.");
  }
  // metodo getter para obter valor de atributo privado
  // get ligado(): Este é um getter. Ele é um método especial para "obter" o valor de uma propriedade (geralmente uma privada)
  // A vantagem de usar um getter é que você pode acessá-lo como se fosse uma propriedade normal (carro.ligado), mas por baixo dos panos, ele está executando o método return this._ligado;.
  // Isso ajuda a proteger a propriedade interna e a criar um código mais seguro.
  get ligado() {
    return this._ligado;
  }
}

/* console.log(veiculoNovo);
veiculoNovo.ligar();
veiculoNovo.desligar();
console.log("O carro está ligado?", veiculoNovo.ligado)*/

// herança
// Ela permite que uma classe "filha" (subclasse) herde as propriedades e métodos de uma classe "pai" (superclasse).
// herda automaticamente os atributos marca, modelo, ano e _ligado, além dos métodos ligar(), desligar() e get ligado().
class Moto extends Veiculo {
  constructor(marca, modelo, ano) {
    super(marca, modelo, ano);
  }
}

/*console.log(novaMoto);
novaMoto.ligar(); */

class Carro extends Veiculo {
  constructor(marca, modelo, ano, numeroPortas) {
    super(marca, modelo, ano);
    //O Carro tem uma propriedade extra que a Moto não tem: numeroPortas.
    // Isso demonstra que a classe filha pode ter suas próprias características, além das que ela herdou.
    this.numeroPortas = numeroPortas;
  }

  // metodo
  // abrirPortas(): Da mesma forma, Carro tem um método extra que é exclusivo dele.
  abrirPortas() {
    console.log("As portas do carro foram abertas");
  }
}

// instância
// new Carro(...): Isso é a instância de um objeto.
// Você está usando a "planta" (Carro) para "construir" um objeto real chamado carro.
// Você passa os valores para o constructor para inicializar as propriedades (marca, modelo, etc.).
const carro = new Carro("FIAT", "PULSE", "2025");
const moto = new Moto("SUZUKI", "MT-07", "2025");

carro.ligar(); // chamando o método ligar do objeto carro. Esse método foi herdado da classe Veiculo.
carro.desligar(); // E aqui, você chama o método exclusivo da classe Carro.
carro.abrirPortas(); // Por fim, você usa o getter para acessar a propriedade _ligado de forma segura

console.log("o carro esta ligado?", carro.ligado);
