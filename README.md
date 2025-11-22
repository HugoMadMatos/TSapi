# TSapi

API RESTful construída com Express.js

## 🚀 Início Rápido

### Instalação

```bash
npm install
```

### Configuração

1. Copie o arquivo `.env.example` para `.env`:
```bash
cp .env.example .env
```

2. Configure as variáveis de ambiente no arquivo `.env`:
```env
PORT=3000
NODE_ENV=development
CORS_ORIGIN=*
```

### Executar

**Desenvolvimento (com nodemon):**
```bash
npm run dev
```

**Produção:**
```bash
npm start
```

O servidor estará rodando em `http://localhost:3000`

## 📁 Estrutura do Projeto

```
.
├── config/           # Arquivos de configuração
├── controllers/      # Controladores (lógica de negócio)
├── middlewares/     # Middlewares customizados
├── routes/          # Definição de rotas
├── app.js           # Configuração do Express
├── index.js         # Ponto de entrada do servidor
└── package.json     # Dependências do projeto
```

## 🔌 Endpoints

### Health Check
- `GET /api/health` - Verifica o status da API

### Usuários
- `GET /api/users` - Lista todos os usuários
- `GET /api/users/:id` - Obtém um usuário por ID
- `POST /api/users` - Cria um novo usuário
- `PUT /api/users/:id` - Atualiza um usuário
- `DELETE /api/users/:id` - Deleta um usuário

## 📝 Exemplos de Uso

### Criar um usuário
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "João Silva", "email": "joao@example.com"}'
```

### Listar todos os usuários
```bash
curl http://localhost:3000/api/users
```

### Obter um usuário por ID
```bash
curl http://localhost:3000/api/users/1
```

### Atualizar um usuário
```bash
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "João Santos", "email": "joao.santos@example.com"}'
```

### Deletar um usuário
```bash
curl -X DELETE http://localhost:3000/api/users/1
```

## 🛠️ Tecnologias

- **Express.js** - Framework web
- **CORS** - Middleware para CORS
- **Helmet** - Segurança HTTP
- **Morgan** - Logger de requisições HTTP
- **dotenv** - Gerenciamento de variáveis de ambiente
- **Nodemon** - Auto-reload em desenvolvimento

## 📄 Licença

ISC
