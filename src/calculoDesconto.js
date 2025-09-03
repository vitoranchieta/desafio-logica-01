function calcularDesconto(valorCompra, valorDesconto){
    const valorTotalCompra = valorCompra -  valorDesconto;
    return valorTotalCompra;

}

module.exports = { calcularDesconto }