const produtos = [
  { nome: "Arroz pacote 5kg", preco: 13.90 },
  { nome: "Contra-Filé 1kg", preco: 24.90 },
  { nome: "Frango", preco: 20.90 },
  { nome: "Feijão pacote 1kg", preco: 5.80 },
  { nome: "Trigo 1kg", preco: 2.10 },
  { nome: "Polvilho 1kg", preco: 3.10 },
  { nome: "Pão 4 un.", preco: 2.00 },
  { nome: "Leite 1L", preco: 2.75 },
  { nome: "Açúcar 2kg", preco: 5.20 },
  { nome: "Sal 1kg", preco: 3.00 },
  { nome: "Óleo de Soja 1L", preco: 2.99 },
  { nome: "Óleo de Girassol 1L", preco: 7.50 },
  { nome: "Queijo 200g", preco: 6.00 },
  { nome: "Macarrão Spagetti", preco: 3.50 },
  { nome: "Lata de Atum", preco: 5.80 }
];

const valor = parseFloat(process.argv[2]);
let possiveisUnidades = [];

console.log(`Com R$ ${valor.toFixed(2)} pode comprar:`);
for (let i = 0; i < produtos.length ; i++) {
  let conta = Math.floor(valor / produtos[i].preco);
  possiveisUnidades.push({
    nome: produtos[i].nome,
    unidades: conta
  });
   
}
console.log(possiveisUnidades);