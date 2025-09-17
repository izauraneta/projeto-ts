var input = require('prompt-sync')();
var valorReais = Number(input('Digite o valor em reais (R$): '));
var cotacaoDolar = Number(input('Digite a cotação do dólar (ex: 5.10): '));
var valorConvertido = valorReais / cotacaoDolar;
console.log("O valor de R$ ".concat(valorReais.toFixed(2), " equivale a US$ ").concat(valorConvertido.toFixed(2)));
