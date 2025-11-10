# API RESTful de Gestão de Produtos - Challenge FullStack Spec I Boticário

API RESTful para gestão de produtos com Node.js, Fastify, TypeScript e boas práticas de desenvolvimento.

## 🚀 Tecnologias

- **Node.js** - Runtime JavaScript
- **Fastify** - Framework web de alta performance
- **TypeScript** - Superset JavaScript com tipagem estática
- **Zod** - Validação de schemas e variáveis de ambiente
- **Vitest** - Framework de testes unitários e de integração
- **ESLint** - Linter para identificar e corrigir problemas no código
- **Prettier** - Formatador de código
- **Husky** - Git hooks para automatizar tarefas
- **Lint-Staged** - Executar linters em arquivos staged
- **tsup** - Bundler TypeScript extremamente rápido
- **tsx** - Execução de TypeScript com hot reload

## 📁 Estrutura do Projeto

```
src/
├── @types/                    # Definição de tipos e interfaces
│   ├── product.types.ts       # Tipos relacionados a produtos
│   └── errors.types.ts        # Classes de erro personalizadas
├── application/
│   ├── config/
│   │   └── env/
│   │       └── index.ts       # Configuração e validação de env vars com Zod
│   ├── http/
│   │   ├── constants/
│   │   │   └── success-messages.ts
│   │   ├── controllers/
│   │   │   └── product.controller.ts
│   │   ├── routes/
│   │   │   ├── index.ts
│   │   │   └── product.routes.ts
│   │   └── schemas/
│   │       └── product.schema.ts  # Validação de requisições com Zod
│   ├── libs/
│   │   ├── db.ts              # Banco de dados em memória
│   │   └── product-helper.ts  # Funções auxiliares
│   ├── repositories/
│   │   └── product.repository.ts
│   └── use-cases/
│       ├── create-product.use-case.ts
│       ├── get-product.use-case.ts
│       ├── update-product.use-case.ts
│       └── delete-product.use-case.ts
├── __tests__/
│   ├── unit/                  # Testes unitários
│   └── integration/           # Testes de integração
├── app.ts                     # Configuração do Fastify
└── server.ts                  # Inicialização do servidor
```

## 🔧 Instalação

```bash
# Instalar dependências
npm install

# Copiar arquivo de exemplo de variáveis de ambiente
cp .env.example .env

# Inicializar Husky (hooks git)
npm run prepare
```

## 🏃 Executando a aplicação

```bash
# Modo desenvolvimento (com hot reload)
npm run dev

# Build para produção
npm run build

# Executar versão de produção
npm start
```

## 🧪 Testes

```bash
# Executar todos os testes
npm test

# Testes com interface visual
npm run test:ui

# Testes com cobertura
npm run test:coverage
```

## 📝 Linting e Formatação

```bash
# Executar ESLint
npm run lint

# Formatar código com Prettier
npm run format
```

## 📋 API Endpoints

### Criar Produto
```http
POST /products
Content-Type: application/json

{
  "sku": 43264,
  "name": "L'Oréal Professionnel Expert Absolut Repair Cortex Lipidium",
  "inventory": {
    "warehouses": [
      {
        "locality": "SP",
        "quantity": 12,
        "type": "ECOMMERCE"
      },
      {
        "locality": "MOEMA",
        "quantity": 3,
        "type": "PHYSICAL_STORE"
      }
    ]
  }
}
```

**Resposta (201 Created):**
```json
{
  "message": "Produto criado com sucesso",
  "data": {
    "sku": 43264,
    "name": "L'Oréal Professionnel Expert Absolut Repair Cortex Lipidium",
    "inventory": {
      "quantity": 15,
      "warehouses": [
        {
          "locality": "SP",
          "quantity": 12,
          "type": "ECOMMERCE"
        },
        {
          "locality": "MOEMA",
          "quantity": 3,
          "type": "PHYSICAL_STORE"
        }
      ]
    },
    "isMarketable": true
  }
}
```

### Buscar Produto por SKU
```http
GET /products/:sku
```

**Resposta (200 OK):**
```json
{
  "message": "Produto recuperado com sucesso",
  "data": {
    "sku": 43264,
    "name": "L'Oréal Professionnel Expert Absolut Repair Cortex Lipidium",
    "inventory": {
      "quantity": 15,
      "warehouses": [...]
    },
    "isMarketable": true
  }
}
```

### Atualizar Produto
```http
PUT /products/:sku
Content-Type: application/json

{
  "name": "Novo nome do produto",
  "inventory": {
    "warehouses": [
      {
        "locality": "RJ",
        "quantity": 20,
        "type": "ECOMMERCE"
      }
    ]
  }
}
```

**Resposta (200 OK):**
```json
{
  "message": "Produto atualizado com sucesso",
  "data": {
    "sku": 43264,
    "name": "Novo nome do produto",
    "inventory": {
      "quantity": 20,
      "warehouses": [...]
    },
    "isMarketable": true
  }
}
```

### Deletar Produto
```http
DELETE /products/:sku
```

**Resposta (200 OK):**
```json
{
  "message": "Produto deletado com sucesso"
}
```

### Health Check
```http
GET /health
```

**Resposta (200 OK):**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🎯 Regras de Negócio

### Cálculo de Propriedades Derivadas

1. **inventory.quantity**: Calculada automaticamente na criação/atualização do produto
   - É a soma de todas as quantidades dos warehouses
   - Calculada no momento da inserção/atualização

2. **isMarketable**: Calculada automaticamente
   - Um produto é marketable quando `inventory.quantity > 0`
   - Recalculada sempre que o inventário é atualizado

### Validações

- SKU deve ser único (não pode haver produtos duplicados)
- SKU deve ser um número inteiro positivo
- Nome do produto é obrigatório
- Pelo menos um warehouse deve ser informado
- Quantity de cada warehouse deve ser >= 0
- Type de warehouse deve ser `ECOMMERCE` ou `PHYSICAL_STORE`

### Erros

- **409 Conflict**: Tentativa de criar produto com SKU já existente
- **404 Not Found**: Produto não encontrado
- **400 Bad Request**: Dados de entrada inválidos
- **500 Internal Server Error**: Erro interno do servidor

## 🏗️ Arquitetura

A aplicação segue os princípios de **Clean Architecture** e **SOLID**:

- **Separação de responsabilidades**: Cada camada tem uma responsabilidade específica
- **Inversão de dependências**: Use cases dependem de interfaces, não de implementações concretas
- **Testabilidade**: Componentes isolados e fáceis de testar
- **Manutenibilidade**: Código organizado e de fácil compreensão

### Camadas

1. **@types**: Definição de tipos e interfaces compartilhadas
2. **use-cases**: Lógica de negócio da aplicação
3. **repositories**: Acesso a dados (abstração do banco de dados)
4. **controllers**: Manipulação de requisições HTTP
5. **routes**: Definição de rotas da API
6. **libs**: Utilitários e bibliotecas auxiliares

## 🔒 Qualidade de Código

- **TypeScript**: Tipagem estática para prevenir erros
- **ESLint**: Análise estática de código
- **Prettier**: Formatação consistente
- **Husky**: Pre-commit hooks para garantir qualidade
- **Lint-Staged**: Executa linters apenas em arquivos modificados
- **Vitest**: Testes unitários e de integração
- **Zod**: Validação em tempo de execução

## 🗄️ Banco de Dados em Memória

A aplicação utiliza um banco de dados simulado em memória (`src/application/libs/db.ts`) que implementa:

- Armazenamento em `Map` para performance O(1)
- Operações CRUD completas
- Suporte a testes (método `clear()`)
- Padrão Singleton para garantir única instância

### Implementadas

✅ Separação clara de responsabilidades (Clean Architecture)  
✅ Validação robusta com Zod  
✅ Tratamento de erros personalizado  
✅ Testes unitários e de integração  
✅ Documentação completa  
✅ Health check endpoint  
✅ Configuração de ambiente com validação  
✅ Graceful shutdown  
✅ CORS habilitado  

## 📄 Licença

MIT

---

Desenvolvido com ❤️ como parte do desafio técnico
