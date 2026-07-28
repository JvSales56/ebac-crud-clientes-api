# 📋 Cadastro de Clientes - CRUD com JavaScript

Projeto desenvolvido com **HTML, CSS e JavaScript Vanilla**, utilizando a API **CrudCrud** para realizar operações de **CRUD (Create, Read, Update e Delete)** de clientes.

O sistema permite cadastrar clientes, listar os registros armazenados, editar informações existentes e excluir clientes da base de dados, consumindo uma API REST por meio da Fetch API.

---

## 🚀 Funcionalidades

- ✅ Cadastro de clientes
- ✅ Listagem automática dos clientes cadastrados
- ✅ Atualização (edição) de clientes
- ✅ Exclusão de clientes
- ✅ Validação básica dos campos do formulário
- ✅ Comunicação com API REST utilizando Fetch API
- ✅ Feedback visual para operações realizadas
- ✅ Atualização automática da lista após alterações
- ✅ Manipulação dinâmica do DOM

---

## 🖥️ Demonstração

O sistema possui:

- Formulário para cadastro de clientes
- Campo para Nome
- Campo para CPF
- Campo para E-mail
- Lista dinâmica dos clientes cadastrados
- Botões para editar e excluir cada cliente

---

## 🛠️ Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- CrudCrud API

---

## 📁 Estrutura do projeto

```text
📦 cadastro-clientes-crud
│
├── index.html
├── README.md
│
├── scripts
│   └── script.js
│
└── styles
    └── style.css
```

---

## ⚙️ Como executar

1. Clone este repositório
2. Entre na pasta do projeto
3. Abra o arquivo `index.html` no navegador.

---

## 🔄 Operações implementadas

### ➕ Create

Realiza o cadastro de um novo cliente através de uma requisição **POST** para a API.

---

### 📄 Read

Ao carregar a página, todos os clientes cadastrados são recuperados utilizando uma requisição **GET**.

---

### ✏️ Update

Ao clicar em **Atualizar**, os dados do cliente são carregados no formulário para edição.

Após salvar, é enviada uma requisição **PUT** atualizando o registro na API.

---

### ❌ Delete

Cada cliente possui um botão **Excluir**, responsável por enviar uma requisição **DELETE** para remover o registro.

---

## 📚 Conceitos praticados

Durante o desenvolvimento deste projeto foram praticados conceitos como:

- Manipulação do DOM
- Eventos do JavaScript
- Arrow Functions
- Template Literals
- Organização de funções
- Programação assíncrona
- Promises
- Fetch API
- Requisições HTTP
- Métodos GET
- Métodos POST
- Métodos PUT
- Métodos DELETE
- JSON
- Manipulação de listas
- Atualização dinâmica da interface
- Tratamento de erros com `.catch()`
- Separação de responsabilidades no código

---

## 🎯 Objetivo do projeto

Este projeto foi desenvolvido com o objetivo de praticar conceitos fundamentais do desenvolvimento Front-end, especialmente a comunicação com APIs REST utilizando JavaScript puro.

Além disso, serviu como exercício para consolidar conhecimentos sobre operações CRUD, manipulação do DOM e organização de código.

---

## 📈 Possíveis melhorias

- 🔍 Busca de clientes
- 📄 Paginação
- 📝 Máscara para CPF
- ✔️ Validação completa dos campos
- 📱 Layout totalmente responsivo
- 🔔 Notificações (Toast)
- 🎨 Melhorias visuais
- 🔒 Confirmação antes de excluir um cliente
- 📌 Modal para edição dos dados
- 🔑 Integração com autenticação

---

## 👨‍💻 Autor

Desenvolvido por **João Sales** como parte dos estudos de **Análise e Desenvolvimento de Sistemas**, praticando consumo de APIs REST e operações CRUD utilizando JavaScript.

---