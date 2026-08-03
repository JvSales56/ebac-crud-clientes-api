export const API_URL = "https://crudcrud.com/api/18fca0dc80bc4c43bbb64397da3a942f/clientes";

export const obterElemento = (id) => document.getElementById(id);

export const criarElemento = (tag) => document.createElement(tag);

export const focarElemento = (id) => obterElemento(id).focus();

export const limparFormulario = (formulario) => formulario.reset();

export const exibirMensagem = (mensagem) => {
  obterElemento("mensagem").textContent = mensagem;
};

export const limparMensagem = () => {
    exibirMensagem("");
}