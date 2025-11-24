Sistema de Gerenciamento de Zoológico
Desafio Prático – Estágio CIEE/PR

Este projeto foi desenvolvido como parte do desafio técnico proposto pelo CIEE/PR, com o objetivo de demonstrar habilidades em:

Construção de aplicações web

Consumo de APIs REST

Organização de código

Lógica de programação

Implementação completa de CRUD

A aplicação contempla Animais e Cuidados, seguindo fielmente os requisitos do PDF.

1. Tecnologias Utilizadas
Backend

Node.js

Express

CORS

API REST

Armazenamento simples em JSON

data/animais.json

data/cuidados.json

Obs: Os arquivos JSON são criados automaticamente caso não existam.

Frontend

React (Vite)

React Router DOM

TailwindCSS

Fetch API para comunicação com o backend

SPA (Single Page Application)

Design baseado em HSL

Componentização e reutilização de UI

2. Funcionalidades
 CRUD Completo – Animais

Listar

Cadastrar

Editar

Excluir

Campos:
nome, espécie, descrição, dataNascimento, habitat, paisOrigem

 CRUD Completo – Cuidados

Listar

Cadastrar

Editar

Excluir

Campos:
nome, descrição, frequencia

Extras Implementados

Interface moderna com TailwindCSS

Layout responsivo

Validação básica dos formulários

Separação clara entre páginas, serviços e rotas

Feedback visual ao carregar, salvar ou excluir

 3. Estrutura do Projeto

desafioDev/
│
├── backend/
│   ├── server.js            
│   ├── data/
│   │   ├── animais.json
│   │   └── cuidados.json
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Animais.jsx
    │   │   └── Cuidados.jsx
    │   ├── services/api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    └── vite.config.js


4. Como Rodar o Backend
cd backend
npm install
node server.js

A API ficará disponível em:
http://localhost:3000
Teste rápido:
http://localhost:3000/cuidados
http://localhost:3000/animais


5. Como Rodar o Frontend

cd frontend
npm install
npm run dev


A aplicação ficará disponível em:
http://localhost:5173



6. Endpoints da API
Animais
Método	Rota	Descrição
GET	/animais	Lista todos
GET	/animais/:id	Obtém por ID
POST	/animais	Cria novo
PUT	/animais/:id	Atualiza existente
DELETE	/animais/:id	Remove por ID

 Método  Rota           Descrição          
 GET     /cuidados      Lista todos        
 GET     /cuidados/:id  Obtém por ID       
 POST    /cuidados      Cria novo          
 PUT     /cuidados/:id  Atualiza existente 
 DELETE  /cuidados/:id  Remove por ID     
 

7. Sobre o Desafio

O sistema foi desenvolvido atendendo todos os requisitos obrigatórios:

✔ Aplicação web em React
✔ API REST funcional
✔ CRUD completo para duas entidades
✔ Comunicação frontend ↔ backend
✔ Interface agradável e responsiva
✔ Estrutura de pastas organizada
✔ Boas práticas básicas de código