const calcularValorPedido = require('./calcular-valor-pedido');

//AAA = 3 passos de criação de um teste
it('Não deve cobrar valor da entrega quandoi o valor dos produtos for superior a 500', () => {

    //ARRANGE = ARRUMAR
    const meuPedido = {
    itens: [
        { nome: 'Arco encantado', valor: 2000 },
        { nome: 'Entrega', valor: 100, entrega: true }
    ]
} 
//ACT = AÇÂO (o que vai ser testado)
   const resultado = calcularValorPedido(meuPedido)
//ASSERT = ASSERÇÂO(resultado esperado)
   expect(resultado).toBe(2100)
})

it('Deve cobrar valor d efrete caso o valor dos produtos for menor que 500', () =>{
    //ARRANGE
    const meuPedido = {
    itens: [
        { nome: 'Celular', valor: 350},
        { nome: 'Entrega', valor: 100, entrega: true }
    ]
} 
//ACT
const resultado = calcularValorPedido(meuPedido)

//ASSERT
expect(resultado).toBe(450)
})
