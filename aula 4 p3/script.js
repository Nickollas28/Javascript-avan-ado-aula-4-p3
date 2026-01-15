const produto = {
  nome: "Smartphone",
  precoOriginal: 2500,
  desconto: 300,

  get precoFinal() {
    return this.precoOriginal - this.desconto;
  }
};

const status =
  produto.desconto > 0 ? "Em promoção" : "Preço normal";

const textoProduto = `
Nome do produto: ${produto.nome}
Preço original: R$ ${produto.precoOriginal}
Preço com desconto: R$ ${produto.precoFinal}
Status: ${status}
`;

const divProduto = document.getElementById("produto");
divProduto.textContent = textoProduto;
