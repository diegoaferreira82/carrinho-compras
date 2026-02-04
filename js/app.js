let arrCarrinho = [];
let listaProdutos = document.getElementById('lista-produtos');
let carrinhoTotal = document.getElementById('valor-total');
let total = 0;

function limpar() {
    produto.value = '';
    document.getElementById('quantidade').value = '';
    carrinhoTotal.textContent = 'R$ 0';
    listaProdutos.textContent = '';
    arrCarrinho = [];
}

function adicionar() {
    let produto = document.getElementById('produto').value;
    //função SPLIT separa a string em uma array de acordo com a quantidade de ocorrências do caractere
    let nomeProduto = produto.split('-')[0];
    let valorUnitario = produto.split('R$')[1];
    let quantidade = document.getElementById('quantidade').value;
    let preco = quantidade * valorUnitario;
    if (quantidade != '' && quantidade != '0' && nomeProduto != '') {
        total += preco;
        arrCarrinho.push(nomeProduto);
        //listaProdutos.textContent = `${arrCarrinho} ${valorUnitario} ${quantidade} ${preco}`;
        listaProdutos.innerHTML = listaProdutos.innerHTML + `   <section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
        </section>`;
        carrinhoTotal.textContent = `R$ ${total}`;
    }
    document.getElementById('quantidade').value = '0';
}

limpar();