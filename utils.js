// utils.js
function calcularDesconto(preco, percentual) {
  if (percentual < 0 || percentual > 100) {
    throw new Error("Percentual inválido");
  }
  return preco - (preco * percentual) / 100;
}

function buscarPrecoProduto(produtoId) {
  // Simula um banco de dados ou API
  const tabelaPrecos = {
    1: 10.0,
    2: 20.0,
    3: 30.0,
  };

  if (!tabelaPrecos[produtoId]) {
    throw new Error("Produto não encontrado");
  }

  return tabelaPrecos[produtoId];
}

module.exports = { calcularDesconto, buscarPrecoProduto };
