// funções auxiliares
const obterElemento = (id) => document.getElementById(id);

const listaClientes = obterElemento("listaClientes");
const formulario = obterElemento("cliente-form");

const API_URL =
  "https://crudcrud.com/api/f6d25acf747d4fa6810cbb51cace0b1f/clientes";

let clienteEmEdicao = null;

function renderizarCliente(cliente) {
  const item = document.createElement("li");

  item.id = cliente._id;

  item.innerHTML = `
    <div class="dados-cliente">
        <strong>${cliente.nome}</strong><br>
        CPF: ${cliente.cpf}<br>
        Email: ${cliente.email}
    </div>

    <div class="acoes">
        <button onclick="editarCliente('${cliente._id}')">Atualizar</button>
        <button onclick="removerCliente('${cliente._id}')">Excluir</button>
    </div>
`;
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
    })
    .catch((erro) => {
      console.error("Erro ao carregar clientes: ", erro);
    });
}

//POST
formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  obterElemento("mensagem").textContent = "";

  const cliente = {
    nome: obterElemento("nome").value,
    cpf: obterElemento("cpf").value,
    email: obterElemento("email").value,
  };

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

      formulario.reset();

      obterElemento("nome").focus();

      obterElemento("mensagem").textContent = "Cliente cadastrado com sucesso!";
    })
    .catch((erro) => {
      console.error(erro);

      obterElemento("mensagem").textContent = "Erro ao cadastrar cliente.";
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

      obterElemento(id).remove();
      obterElemento("mensagem").textContent = "Cliente removido com sucesso!";
    })
    .catch((erro) => {
      console.error(erro);

      obterElemento("mensagem").textContent = "Erro ao remover cliente.";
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

      obterElemento("nome").focus();
    })
    .catch((erro) => {
      console.error("Erro ao buscar cliente:", erro);
      obterElemento("mensagem").textContent =
        "Erro ao carregar os dados do cliente.";
    });
}

//PUT
function atualizarCliente(id, cliente) {
  obterElemento("mensagem").textContent = "";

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

      formulario.reset();

      obterElemento("btnCadastrar").textContent = "Cadastrar";

      obterElemento("mensagem").textContent = "Cliente atualizado com sucesso!";

      carregarClientes();
    })
    .catch((erro) => {
      console.error(erro);

      obterElemento("mensagem").textContent = "Erro ao atualizar cliente.";
    });
}

carregarClientes();
