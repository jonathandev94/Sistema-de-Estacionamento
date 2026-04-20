class Parquimetro {
    constructor(valorInserido) {
        this.valor = parseFloat(valorInserido);
        this.tempo = 0;
        this.troco = 0;
    }

    calcular() {
        if (this.valor < 1.00) {
            return { erro: "Valor insuficiente (Mínimo R$ 1,00)" };
        }

        if (this.valor >= 3.00) {
            this.tempo = 120;
            this.troco = this.valor - 3.00;
        } else if (this.valor >= 1.50) {
            this.tempo = 60;
            this.troco = this.valor - 1.50;
        } else if (this.valor >= 1.00) {
            this.tempo = 30;
            this.troco = this.valor - 1.00;
        }

        return {
            tempo: this.tempo,
            troco: this.troco.toFixed(2)
        };
    }
}

// Manipulação da Interface (DOM)
document.getElementById('btn-confirmar').addEventListener('click', () => {
    const valorInput = document.getElementById('valor').value;
    const output = document.getElementById('output');
    
    // Instanciando o objeto da classe
    const meuParquimetro = new Parquimetro(valorInput);
    const resultado = meuParquimetro.calcular();

    if (resultado.erro) {
        output.innerHTML = `<p class="insuficiente">${resultado.erro}</p>`;
    } else {
        output.innerHTML = `
            <p class="sucesso">Pagamento Confirmado!</p>
            <p>Tempo liberado: <strong>${resultado.tempo} min</strong></p>
            <p>Troco: <strong>R$ ${resultado.troco}</strong></p>
        `;
    }
});