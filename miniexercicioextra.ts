const input = require('prompt-sync')();

let valorReais = Number(input('Digite o valor em reais (R$): '));
let cotacaoDolar = Number(input('Digite a cotação do dólar (ex: 5.10): '));

let valorConvertido = valorReais / cotacaoDolar;

console.log(`O valor de R$ ${valorReais.toFixed(2)} equivale a US$ ${valorConvertido.toFixed(2)}`);


