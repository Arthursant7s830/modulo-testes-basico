const meuPedido = {
    itens: [
        { nome: 'Poção de vida', valor: 100 },
        { nome: 'espada de prata', valor: 1000 },
        { nome: 'Entrega', valor: 40, entrega: true }
    ]
}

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

console.log(calcularValorPedido(meuPedido));