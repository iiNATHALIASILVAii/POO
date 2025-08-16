// definir classe conta bancaria

class ContaBancaria {
  #saldo;
  constructor() {
    this.#saldo = 0;
  }

  // Metodos
  depositar(valor) {
    this.#saldo += valor;
  }

  sacar(valor) {
    this.#saldo -= valor;
  }

  temSaldoParaSacar(valor) {
    return valor <= this.#saldo;
    /*if (valor <= this.#saldo) { //não usou essa logica pq é um valor buleano
      return true;
    } else {
      return false;
    }*/
  }

  get saldo() {
    return this.#saldo;
  }
}

class CaixaEletronico {
  constructor(conta) {
    this.conta = conta;
  }

  depositar() {
    // pegar o valor do deposito
    const valorDeposito = parseFloat(
      document.getElementById("valorDepositado").value
    );
    // fazer o deposito na conta
    this.conta.depositar(valorDeposito);
    // exibir saldo atualizado
    this.mostrarSaldo(this.conta.saldo);
  }

  sacar() {
    // pegar o valor do saque
    const valorSaque = parseFloat(document.getElementById("valorSaque").value);
    // fazer o saque da conta
    if (this.conta.temSaldoParaSacar(valorSaque)) {
      this.conta.sacar(valorSaque);
      this.mostrarSaldo(this.conta.saldo);
    } else {
      // mostrar saldo insuficiente
      this.mostrarSaldo("Insuficiente!");
    }
  }

  mostrarSaldo(saldo) {
    document.getElementById("saldo").textContent = `Saldo: R$ ${saldo}`;
    document.getElementById("valorDepositado").value = "";
    document.getElementById("valorSaque").value = "";
  }
}

// criar instância
const conta = new ContaBancaria();
const caixaEletronico = new CaixaEletronico(conta);
