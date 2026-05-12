const frutas = ["Laranja", "Uva", "Banana","Morango", "Kiwi"];

console.log("Lista Completa:", frutas);

//apenas a primeira fruta:
console.log("Primeira Fruta:", frutas[0]);

//apenas a ultima fruta:
console.log("Ultima Fruta:", frutas[frutas.length - 1]);

// 2) Uma lista com 6 números inteiros.
const numeros = [10, 20, 30, 40, 50, 60];

let somaTotal = 0;

numeros.forEach( (numero) => {somaTotal = somaTotal + numero;
});

console.log("A soma de todos os números é:", somaTotal);

// 3) Uma lista com 10 números.

const listaDeDez = [5, 12, 8, 55, 2, 19, 33, 7, 40, 15];

let maior = listaDeDez[0];

for (let i = 0; i < listaDeDez.length; i++) {
  if (listaDeDez[i] > maior) {
    maior = listaDeDez[i];
  }
}

console.log("O maior número encontrado foi:", maior);


//4) Criando a tupla
const tuplaAluno = ["João Chato", 22, "3º Ano Tds"];


// Mostrando todas as informações no console
console.log("--- Informações do Aluno ---");
console.log("Nome:", tuplaAluno[0]);
console.log("Idade:", tuplaAluno[1]);
console.log("Turma:", tuplaAluno[2]);

// A tupla inteira de uma vez:
console.log("Tupla completa:", tuplaAluno);

//5) Tupla do produto
const produtoDados = ["Teclado do João", 150.90, 0];

console.log(`O produto ${produtoDados[0]} custa R$ ${produtoDados[1]} e temos ${produtoDados[2]} unidades em estoque.`);

// 3 - Criando a lista com 3 tuplas de filmes
const listaFilmes = [
    ["Alien, O Oitavo Passageiro", 1979, "Ficção Científica"],
    ["Como Mágica", 2026, "Animação"],
    ["Anonimo", 2021, "Acão"]
  ];
  
  // Percorrendo a lista
  console.log("--- Catálogo de Filmes ---");
  
  listaFilmes.forEach((filme) => {
    // Mostrando os dados de cada filme de forma organizada
    console.log(`Filme: ${filme} | Ano: ${filme} | Gênero: ${filme}`);
  });
  
