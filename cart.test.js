
const {
  adicionarProduto,
  removerProduto,
  calcularTotal,
  aplicarCupom,
  limparCarrinho,
} = require('./cart');


const utils = require('./utils');


jest.mock('./utils');

describe('Carrinho de Compras', () => {


  beforeEach(() => {
    limparCarrinho(); 
    jest.clearAllMocks(); 
  });

 
  it('deve adicionar um produto ao carrinho', () => {
    const produtoId = 1;
    const quantidade = 2;
    const precoMockado = 10.0;


    utils.buscarPrecoProduto.mockReturnValue(precoMockado);

   
    
    const itemAdicionado = adicionarProduto(produtoId, quantidade);


    
    expect(itemAdicionado).toEqual({
      produtoId: 1,
      quantidade: 2,
      precoUnitario: 10.0,
      subtotal: 20.0,
    });

    
    expect(utils.buscarPrecoProduto).toHaveBeenCalledWith(produtoId);

    expect(calcularTotal()).toBe(20.0);
  });


  it('deve remover um produto do carrinho', () => {

    utils.buscarPrecoProduto.mockReturnValue(10.0);
    adicionarProduto(1, 1);
    utils.buscarPrecoProduto.mockReturnValue(20.0);
    adicionarProduto(2, 1);

    expect(calcularTotal()).toBe(30.0); 


    removerProduto(1);


    expect(calcularTotal()).toBe(20.0);
  });
  

  it('deve calcular o total corretamente com múltiplos produtos', () => {
    utils.buscarPrecoProduto.mockReturnValue(10.0);
    adicionarProduto(1, 3); 
    utils.buscarPrecoProduto.mockReturnValue(5.0);
    adicionarProduto(2, 4); 

    expect(calcularTotal()).toBe(50.0);
  });


  it('deve aplicar um cupom de desconto corretamente', () => {
    const totalInicial = 100.0;
    const descontoPercentual = 15; 
    const totalComDesconto = 85.0;

   
    utils.buscarPrecoProduto.mockReturnValue(50.0);
    adicionarProduto(1, 2);

    utils.calcularDesconto.mockReturnValue(totalComDesconto);


    const resultado = aplicarCupom(descontoPercentual);

    expect(utils.calcularDesconto).toHaveBeenCalledWith(totalInicial, descontoPercentual);
    
    expect(resultado).toBe(totalComDesconto);
  });
  
  it('deve limpar o carrinho completamente', () => {

    utils.buscarPrecoProduto.mockReturnValue(10.0);
    adicionarProduto(1, 1);
    expect(calcularTotal()).toBe(10.0);

    limparCarrinho();


    expect(calcularTotal()).toBe(0);
  });

});