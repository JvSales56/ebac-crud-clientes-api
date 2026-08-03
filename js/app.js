import { Cliente } from "./classes.js";

import {
  obterElemento,
  criarElemento,
  focarElemento,
  limparFormulario,
  exibirMensagem,
  limparMensagem,
  API_URL,
} from "./utils.js";

const listaClientes = obterElemento("listaClientes");
const formulario = obterElemento("cliente-form");

let clienteEmEdicao = null;

function atualizarContador(listaDeClientes){
  const total = listaDeClientes.reduce((acumulador) => acumulador + 1, 0);
  obterElemento("totalClientes").textContent = total;
}

function renderizarCliente(cliente) {
  const item = criarElemento("li");

  item.id = cliente._id;

  const dadosCliente = criarElemento("div");
  dadosCliente.classList.add("dados-cliente");

  dadosCliente.innerHTML = `
    <strong>${cliente.nome}</strong>
    <p>CPF: ${cliente.cpf}</p>
    <p>Email: ${cliente.email}</p>
  `;

  const acoes = criarElemento("div");
  acoes.classList.add("acoes");

  const btnEditar = criarElemento("button");
  btnEditar.textContent = "Atualizar";
  btnEditar.addEventListener("click", () => {
    editarCliente(cliente._id);
  });

  const btnExcluir = criarElemento("button");
  btnExcluir.textContent = "Excluir";
  btnExcluir.addEventListener("click", () => {
    removerCliente(cliente._id);
  });

  acoes.append(btnEditar, btnExcluir);
  item.append(dadosCliente, acoes);
  listaClientes.appendChild(item);
}

//GET
function carregarClientes() {
  listaClientes.innerHTML = "";

  fetch(API_URL)
    .then((resposta) => {
      if (!resposta.ok) {
        throw new Error("Erro na requisição.");
      }
      return resposta.json();
    })
    .then((listaDeClientes) => {
      listaDeClientes.forEach(renderizarCliente);
      atualizarContador(listaDeClientes);
    })
    .catch((erro) => {
      console.error("Erro ao carregar clientes: ", erro);
    });
}

//POST
formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  limparMensagem();

  const cliente = new Cliente(
    obterElemento("nome").value,
    obterElemento("cpf").value,
    obterElemento("email").value,
  );

  if (clienteEmEdicao) {
    atualizarCliente(clienteEmEdicao, cliente);
  } else {
    cadastrarCliente(cliente);
  }
});

function cadastrarCliente(cliente) {
  fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cliente),
  })
    .then((resposta) => {
      if (!resposta.ok) {
        throw new Error("Erro ao cadastrar.");
      }

      return resposta.json();
    })
    .then((cliente) => {
      renderizarCliente(cliente);
      limparFormulario(formulario);
      focarElemento("nome");
      exibirMensagem("Cliente cadastrado com sucesso!");
    })
    .catch((erro) => {
      console.error(erro);
      exibirMensagem("Erro ao cadastrar cliente.");
    });
}

//DELETE
function removerCliente(id) {
  fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  })
    .then((resposta) => {
      if (!resposta.ok) {
        throw new Error("Erro ao excluir.");
      }

      const item = obterElemento(id);
      if (item){
        item.remove();
      }

      exibirMensagem("Cliente removido com sucesso!");
    })
    .catch((erro) => {
      console.error(erro);
      exibirMensagem("Erro ao remover cliente.");
    });
}

//EDITAR
function editarCliente(id) {
  fetch(`${API_URL}/${id}`)
    .then((resposta) => {
      if (!resposta.ok) {
        throw new Error("Erro ao buscar cliente.");
      }

      return resposta.json();
    })
    .then((cliente) => {
      clienteEmEdicao = id;

      obterElemento("nome").value = cliente.nome;
      obterElemento("cpf").value = cliente.cpf;
      obterElemento("email").value = cliente.email;

      obterElemento("btnCadastrar").textContent = "Salvar Alterações";
      focarElemento("nome");
    })
    .catch((erro) => {
      console.error("Erro ao buscar cliente:", erro);
      exibirMensagem("Erro ao carregar os dados do cliente.");
    });
}

//PUT
function atualizarCliente(id, cliente) {
  limparMensagem();

  fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cliente),
  })
    .then((resposta) => {
      if (!resposta.ok) {
        throw new Error("Erro ao atualizar cliente.");
      }

      clienteEmEdicao = null;
      limparFormulario(formulario);
      obterElemento("btnCadastrar").textContent = "Cadastrar";
      focarElemento("nome");
      exibirMensagem("Cliente atualizado com sucesso!");
      carregarClientes();
    })
    .catch((erro) => {
      console.error(erro);
      exibirMensagem("Erro ao atualizar cliente.");
    });
}

carregarClientes();