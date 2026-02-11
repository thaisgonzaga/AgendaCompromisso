# 📅 AgendaCompromisso

Sistema web para gerenciamento de compromissos desenvolvido com Vue.js, utilizando arquitetura SPA baseada em componentes.

---

# 📌 Objetivo do Projeto

O **AgendaCompromisso** é uma aplicação web do tipo **Single Page Application (SPA)** que permite o gerenciamento de compromissos por meio de operações de cadastro, listagem e remoção.

O objetivo técnico do projeto é:

- Aplicar conceitos de arquitetura frontend moderna
- Utilizar gerenciamento de estado centralizado
- Trabalhar com roteamento em SPA
- Implementar reatividade com Composition API
- Organizar código com separação clara de responsabilidades

A aplicação serve como base para evolução futura, podendo ser integrada a um backend via API REST e banco de dados.

---

## 📚 Links para conteúdos técnicos adicionais

- Vue.js – https://vuejs.org/
- Pinia – https://pinia.vuejs.org/
- Vue Router – https://router.vuejs.org/
- Vite – https://vitejs.dev/
- Arquitetura SPA – https://developer.mozilla.org/pt-BR/docs/Glossary/SPA

---

## 📎 Materiais relacionados ao negócio

> Este projeto é de natureza técnica e educacional.  
> Pode ser evoluído futuramente com:

- Modelo de negócio
- Definição de personas
- Modelo de domínio
- Épicos e histórias de usuário
- Roadmap de produto

---

# 🏗️ Arquitetura e Stack

## 📐 Descrição da Arquitetura

O projeto segue o padrão:

- Single Page Application (SPA)
- Arquitetura baseada em componentes
- Gerenciamento de estado centralizado
- Separação de responsabilidades (View, Store, Router, Utils)

Como a aplicação é monolítica e frontend-only, sua arquitetura está documentada neste próprio README.

A organização estrutural é:

src/
├── components/
├── router/
├── stores/
├── utils/
├── view/
├── App.vue
└── main.js


---

## 🧩 Representação da Arquitetura

Usuário
↓
Views (HomeView / NovoCompromissoView)
↓
Store (Pinia)
↓
Reatividade do Vue
↓
Atualização automática da Interface


O Vue Router controla qual View será renderizada no `<router-view />`.

---

## 💻 Linguagem e Frameworks

- JavaScript (ES6+)
- Vue.js 3
- Pinia
- Vue Router
- Vite
- Font Awesome

> As versões detalhadas podem ser consultadas no arquivo `package.json`.

---

## 📦 Dependências do Projeto

Principais dependências:

- vue
- pinia
- vue-router
- @vitejs/plugin-vue
- font-awesome

A lista completa pode ser consultada no arquivo:

# 🔄 Testes e Validações

## 🧪 Testes e Validação Manual

Atualmente o projeto utiliza validação manual funcional, através de:

- Cadastro de novo compromisso  
- Validação de campos obrigatórios   
- Remoção de compromissos  
- Teste de navegação entre rotas  

### Fluxo básico de validação:

1. Criar compromisso  
2. Confirmar exibição na Home   
3. Remover compromisso 
4. onfirmar atualização reativa da interface  

---

# ▶️ Como Rodar o Sistema

## 📋 Pré-requisitos

Certifique-se de que você possui instalado em sua máquina:

- Node.js (versão LTS recomendada)
- npm (geralmente instalado junto com o Node)  

Para verificar se está instalado:

```bash
node -v
npm -v

## 📥 Clonar o Repositório

```bash
git clone <URL_DO_REPOSITORIO>


## 📂 Entrar na pasta do projeto

```bash
cd AgendaCompromisso

## 📦 Instalar Dependências

```bash
npm install
```

Esse comando instalará todas as dependências listadas no arquivo `package.json`.

---

## 🚀 Executar em Ambiente de Desenvolvimento

```bash
npm run dev
```

Após executar o comando, o Vite iniciará o servidor de desenvolvimento.

A aplicação estará disponível em:

```
http://localhost:5173
```


# 📈 Evolução Arquitetural Futura

Possíveis melhorias estruturais:

- Persistência em LocalStorage  
- Integração com API REST  
- Backend com Node.js ou Spring  
- Banco de dados relacional ou NoSQL  
- Sistema multiusuário  
- Autenticação JWT  
- Deploy em ambiente cloud  

# 👩‍💻 Autora

**Thaís Rodrigues Gonzaga Moloni**
Bacharelado em Ciência da Computação  
Foco em desenvolvimento web moderno e arquitetura frontend  