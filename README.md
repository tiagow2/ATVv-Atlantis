# Sistema Atlantis

Sistema de gerenciamento de hospedagens desenvolvido em TypeScript.

## Sobre o Backend

O backend é uma API REST usando Node.js, Express, TypeScript e Prisma ORM com banco SQLite.

A aplicação segue arquitetura cliente-servidor. O frontend React consome a API através de requisições HTTP. O Prisma faz o mapeamento objeto-relacional e gera as queries SQL.

## Tecnologias

- Frontend: React + TypeScript + Vite
- Backend: Node.js + Express + TypeScript
- ORM: Prisma
- Banco: SQLite
- Node.js: 18.x ou superior

## Estrutura

```
atvV/
├── backend/
│   ├── prisma/
│   └── src/
└── src/
    ├── pages/
    └── store/
```

## Instalação

### Backend

```powershell
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run seed
npm run dev
```

Backend roda em `http://localhost:4000`

### Frontend

```powershell
cd ..
npm install
npm run dev
```

Frontend roda em `http://localhost:5173`

## Testes

### Cadastro de Cliente

1. Acesse `http://localhost:5173`
2. Vá em "Clientes"
3. Clique em "Novo Cliente"
4. Preencha nome, data de nascimento
5. Adicione documentos (tipo, número, data)
6. Adicione telefones (DDD, número)
7. Preencha endereço
8. Clique em "Cadastrar"

### Cadastro de Dependente

1. Selecione um cliente titular
2. Clique em "Adicionar Dependente"
3. Preencha nome e data de nascimento
4. O dependente herda endereço e telefone do titular

### Cadastro de Acomodação

1. Acesse "Acomodações"
2. Clique em "Nova Acomodação"
3. Preencha nome, camas, suítes, climatização, garagem
4. Salve

### Check-in

1. Acesse "Hospedagens"
2. Clique em "Novo Check-in"
3. Selecione cliente e acomodação disponível
4. Confirme

### Check-out

1. Na lista de hospedagens ativas
2. Selecione uma hospedagem
3. Clique em "Check-out"

## Visualizar Banco

Para ver os dados salvos:

```powershell
cd backend
npx prisma studio
```

Abre em `http://localhost:5555`

## Rotas da API

### Clientes
- `GET /api/clientes` - Listar
- `GET /api/clientes/:id` - Buscar
- `POST /api/clientes` - Criar
- `PUT /api/clientes/:id` - Atualizar
- `DELETE /api/clientes/:id` - Remover
- `POST /api/clientes/:id/dependentes` - Adicionar dependente

### Acomodações
- `GET /api/acomodacoes`
- `GET /api/acomodacoes/:id`
- `POST /api/acomodacoes`
- `PUT /api/acomodacoes/:id`
- `DELETE /api/acomodacoes/:id`

### Hospedagens
- `GET /api/hospedagens`
- `POST /api/hospedagens/checkin`
- `POST /api/hospedagens/checkout`

## Problemas Comuns

Porta 4000 ocupada: verifique com `netstat -ano | findstr :4000`

Porta 5173 ocupada: verifique com `netstat -ano | findstr :5173`

Erro de conexão: certifique que o backend está rodando

Banco não atualiza: execute `npx prisma migrate reset` no backend

Erro @prisma/client: execute `npx prisma generate` no backend

## Funcionalidades

- CRUD de clientes (titular e dependentes)
- CRUD de acomodações
- Check-in e check-out de hospedagens
- Validação de disponibilidade de acomodação
- Persistência em banco SQLite
- Interface web responsiva

## Testar API via Terminal

Listar clientes:
```powershell
Invoke-RestMethod -Uri 'http://localhost:4000/api/clientes'
```

Criar cliente:
```powershell
$dados = @{ nome = 'João'; dataNascimento = '1990-05-15' } | ConvertTo-Json
Invoke-RestMethod -Uri 'http://localhost:4000/api/clientes' -Method Post -ContentType 'application/json' -Body $dados
```

Listar acomodações:
```powershell
Invoke-RestMethod -Uri 'http://localhost:4000/api/acomodacoes'
```

Listar hospedagens:
```powershell
Invoke-RestMethod -Uri 'http://localhost:4000/api/hospedagens'
```
