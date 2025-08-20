# Farmácia Virtual (AWS)

Projeto exemplo de uma plataforma de farmácia virtual usando **Node.js + Express**, **MySQL (RDS)** e **S3** para imagens. Frontend simples em HTML/CSS/JS servido pelo próprio Express.

## Arquitetura (resumo)
- **Amazon VPC** com sub-redes públicas/privadas (produção)
- **EC2** para hospedar Node.js/Express (backend + frontend estático)
- **RDS MySQL** para dados (usuários, produtos, pedidos)
- **S3** para armazenar imagens de produtos
- **CloudWatch** para logs/monitoramento (produção)

## Requisitos locais
- Node.js >= 18
- npm
- MySQL >= 8

## Passo a passo (local)
1. Crie o banco e tabelas:
   ```sql
   SOURCE ./sql/schema.sql;
   SOURCE ./sql/seed.sql;
   ```
2. Copie `.env.example` para `.env` e ajuste as variáveis:
   ```bash
   cp .env.example .env
   ```
3. Instale dependências e inicie:
   ```bash
   cd backend
   npm install
   npm start
   ```
4. Acesse no navegador: `http://localhost:3000`

## Deploy na AWS (guia rápido)
- **RDS MySQL** em sub-rede privada (Multi-AZ recomendado)
- **EC2** em sub-rede pública com Security Group liberando portas 80/443 (ou 3000)
- **Security Groups**:
  - EC2: Inbound 80/443 do mundo; Outbound 3306 **apenas** para o SG do RDS
  - RDS: Inbound 3306 **apenas** do SG do EC2
- **S3**: bucket para imagens com políticas de acesso adequadas (ex.: objetos públicos via CloudFront)
- **Parameter Store/Secrets Manager** (recomendado) para credenciais do banco

## Rotas principais
- `GET /api/products` – lista produtos
- `POST /api/products` – cria produto
- `GET /api/users` – lista usuários
- `POST /api/users` – cria usuário

## Estrutura
```
farmacia-aws/
├─ backend/
│  ├─ server.js
│  ├─ db.js
│  ├─ routes/
│  │  ├─ products.js
│  │  └─ users.js
│  ├─ package.json
│  └─ .env.example
├─ frontend/
│  ├─ index.html
│  ├─ style.css
│  └─ script.js
├─ sql/
│  ├─ schema.sql
│  └─ seed.sql
└─ README.md
```

## Notas
- Este projeto é educacional e uma base para evoluir com autenticação (Cognito), uploads para S3, CloudFront, CI/CD etc.
