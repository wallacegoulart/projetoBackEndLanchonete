import Fila from './fila.js';
import menu from './menu.js';
import fazerPedido from './sistemaPedido.js';


console.log("-----------CARDÁPIO DA LACHONETE-----------");

menu.forEach((preco, item) => {
    console.log(`${item}: R$ ${preco.toFixed(2)}`);
});
console.log("-------------------------------------------\n");

const filaDePedidos = new Fila();
fazerPedido(filaDePedidos, menu, ["X-Tudo", "Refrigerante"]);
fazerPedido(filaDePedidos, menu, ["Veggie Burger"]);
fazerPedido(filaDePedidos, menu, ["Batata Frita", "Milk-shake"]);
console.log("\n");

console.log("-----------Fila de pedidos antes do preparo-----------");
console.log(filaDePedidos.itens);
console.log("------------------------------------------------------\n");

console.log("Cozinha iniciando o preparo dos pedidos...\n");
while(!filaDePedidos.itens){
    const pedidoAtual = filaDePedidos.desenfileirar();
    console.log(`PREPARANDO PEDIDO #${pedidoAtual.id} - Itens: ${pedidoAtual.itens.join(", ")} - Valor Total: R$ ${pedidoAtual.valorTotal.toFixed(2)}`);
    console.log(`PEDIDO #${pedidoAtual.id} PRONTO!\n`);
}

console.log('Fila final de pedidos: ',filaDePedidos.itens);