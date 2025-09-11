const calcularValorPedido = require('./calcular-valor-pedido');

it('Não deve cobrar valor da entrega quandoi o valor dos produtos for superior a 500', () => {
    const meuPedido = {
    itens: [
        { nome: 'Arco encantado', valor: 2000 },
        { nome: 'Entrega', valor: 100, entrega: true }
    ]
}

   const resultado = calcularValorPedido(meuPedido)

   expect(resultado).toBe(2100)
})


