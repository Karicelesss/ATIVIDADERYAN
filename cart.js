// cart.js
const { calcularDesconto, buscarPrecoProduto } = require("./utils");

let carrinho = [];

function adicionarProduto(produtoId, quantidade) {
  const precoUnitario = buscarPrecoProduto(produtoId);
  const item = {
    produtoId,
    quantidade,
    precoUnitario,
    subtotal: precoUnitario * quantidade,
  };
  carrinho.push(item);
  return item;
}

function removerProduto(produtoId) {
  carrinho = carrinho.filter((item) => item.produtoId !== produtoId);
  return carrinho;
}

function calcularTotal() {
  return carrinho.reduce((acc, item) => acc + item.subtotal, 0);
}

function aplicarCupom(percentual) {
  const total = calcularTotal();
  return calcularDesconto(total, percentual);
}

function limparCarrinho() {
  carrinho = [];
  return carrinho;
}

module.exports = {
  adicionarProduto,
  removerProduto,
  calcularTotal,
  aplicarCupom,
  limparCarrinho,
};