# 🦅 Falcon Vision — API de Chamados Técnicos

Sistema de gerenciamento de chamados técnicos desenvolvido com Node.js + Express, containerizado com Docker e integração contínua via GitHub Actions.

---

## 🚀 Como rodar

### Opção 1 — Direto com Node.js

```bash
npm install
node server.js
```

### Opção 2 — Via Docker (recomendado)

```bash
# Construir a imagem
docker build -t falconvision .

# Rodar o container
docker run -p 3000:3000 falconvision
```

A API estará disponível em: **http://localhost:3000**

---

## 📡 Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/` | Health check |
| GET | `/chamados` | Lista todos os chamados |
| GET | `/chamados/:id` | Busca chamado por ID |
| POST | `/chamados` | Cria novo chamado |
| PUT | `/chamados/:id/status` | Atualiza status/técnico/avaliação |
| DELETE | `/chamados/:id` | Remove um chamado |

### Exemplo — Criar chamado (POST /chamados)

```json
{
  "tipo": "Problema de Software / Sistema",
  "mod": "Financeiro",
  "urg": "Alta",
  "desc": "Sistema não abre após atualização.",
  "cliente": "João Silva"
}
```

### Exemplo — Atualizar status (PUT /chamados/:id/status)

```json
{
  "status": "progress",
  "tec": "Carlos Técnico"
}
```

---

## 🛠️ Tecnologias

- **Node.js** + **Express** — servidor da API
- **Docker** — containerização
- **GitHub Actions** — CI/CD automático

---

## 🗂️ Estrutura do projeto

```
falcon-vision/
├── server.js              # API principal
├── package.json           # Dependências
├── Dockerfile             # Containerização
├── .dockerignore
├── falcon_vision.html     # Frontend
└── .github/
    └── workflows/
        └── ci.yml         # Pipeline CI/CD
```
