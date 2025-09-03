const { calcularDesconto } = require('../src/calculoDesconto');

const valorDaCompraComDesconto = calcularDesconto(99.90, 10);

console.log(valorDaCompraComDesconto);