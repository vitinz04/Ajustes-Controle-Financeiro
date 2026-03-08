const balanco = document.getElementById("balanco");
const dinheiroPositivo = document.getElementById("din-positivo");
const dinheiroNegativo = document.getElementById("din-negativo");
const lista = document.getElementById("transacoes");

const form = document.getElementById("form");
const descricao = document.getElementById("descricao");
const montante = document.getElementById("montante");
const tipo = document.getElementById("tipo");

let transacoes = JSON.parse(localStorage.getItem("transacoes")) || [];

// ID incremental começando em 0
let nextId = transacoes.length > 0
  ? Math.max(...transacoes.map(t => t.id)) + 1
  : 0;


function atualizarLocalStorage() {
  localStorage.setItem("transacoes", JSON.stringify(transacoes));
}


function adicionarTransacaoDOM(transacao) {

  const li = document.createElement("li");

  const classe = transacao.tipo === "despesa" ? "negativo" : "positivo";
  const operador = transacao.tipo === "despesa" ? "-" : "+";

  li.classList.add(classe);
  li.setAttribute("data-id", transacao.id);

  li.innerHTML = `
    ${transacao.descricao}
    <span>${operador} R$ ${transacao.valor.toFixed(2)}</span>
    <button class="delete-btn">x</button>
  `;

  li.querySelector(".delete-btn").addEventListener("click", () => {
    removerTransacao(transacao.id, li);
  });

  lista.appendChild(li);
}


function atualizarValores() {

  let receitas = 0;
  let despesas = 0;

  transacoes.forEach(t => {
    if (t.tipo === "receita") {
      receitas += t.valor;
    } else {
      despesas += t.valor;
    }
  });

  const total = receitas - despesas;

  balanco.innerText = `R$ ${total.toFixed(2)}`;
  dinheiroPositivo.innerText = `+ R$ ${receitas.toFixed(2)}`;
  dinheiroNegativo.innerText = `- R$ ${despesas.toFixed(2)}`;
}


function removerTransacao(id, elemento) {

  // remove da tela
  elemento.remove();

  // remove do array
  transacoes = transacoes.filter(t => t.id !== id);

  atualizarLocalStorage();
  atualizarValores();
}


function adicionarTransacao(e) {

  e.preventDefault();

  if (descricao.value.trim() === "" || montante.value.trim() === "") {
    alert("Preencha todos os campos");
    return;
  }

  const transacao = {
    id: nextId++,
    descricao: descricao.value,
    valor: Number(montante.value),
    tipo: tipo.value
  };

  transacoes.push(transacao);

  adicionarTransacaoDOM(transacao);
  atualizarValores();
  atualizarLocalStorage();

  descricao.value = "";
  montante.value = "";
}


function iniciar() {

  lista.innerHTML = "";

  transacoes.forEach(adicionarTransacaoDOM);

  atualizarValores();
}


iniciar();

form.addEventListener("submit", adicionarTransacao);