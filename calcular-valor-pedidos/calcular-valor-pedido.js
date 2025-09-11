const calcularValorPedido = pedido => {
    const valorProduto = pedido.itens
    .filter( item => !item.entrega)
    .reduce((totalPedidos, pedidoAtual) => totalPedidos + pedidoAtual.valor, 0);

    const entrega = pedido.itens.filter(item => item.entrega);

    if (valorProduto > 500) {
        return valorProduto
    } else {
        return valorProduto + entrega.valor
    }
}

module.exports = calcularValorPedido