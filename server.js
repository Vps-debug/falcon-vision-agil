const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ── BANCO DE DADOS EM MEMÓRIA ──
let chamados = [
  {
    id: "#0042",
    tipo: "Problema Técnico de Hardware",
    mod: "Financeiro",
    urg: "Urgente",
    desc: "Computador não liga após queda de energia.",
    status: "open",
    cliente: "João Silva",
    tec: null,
    data: "10/06 09:14",
    rating: null,
  },
  {
    id: "#0041",
    tipo: "Problema de Software / Sistema",
    mod: "RH",
    urg: "Alta",
    desc: "Sistema de ponto não reconhece biometria.",
    status: "progress",
    cliente: "Maria Oliveira",
    tec: "Carlos Técnico",
    data: "09/06 15:30",
    rating: null,
  },
  {
    id: "#0040",
    tipo: "Rede / Conectividade",
    mod: "Comercial",
    urg: "Normal",
    desc: "Sem acesso à internet na sala de reuniões.",
    status: "done",
    cliente: "Pedro Costa",
    tec: "Carlos Técnico",
    data: "08/06 11:00",
    rating: 5,
  },
];

let proximoId = 43;

// ── ROTAS ──

// GET / — health check (usado pelo CI e pelo frontend para checar se a API está online)
app.get("/", (req, res) => {
  res.json({ status: "ok", servico: "Falcon Vision API", versao: "1.0.0" });
});

// GET /chamados — lista todos os chamados
app.get("/chamados", (req, res) => {
  res.json(chamados);
});

// GET /chamados/:id — busca um chamado específico
app.get("/chamados/:id", (req, res) => {
  const chamado = chamados.find((c) => c.id === req.params.id);
  if (!chamado) return res.status(404).json({ erro: "Chamado não encontrado" });
  res.json(chamado);
});

// POST /chamados — cria novo chamado
app.post("/chamados", (req, res) => {
  const { tipo, mod, urg, desc, cliente } = req.body;

  if (!tipo || !desc) {
    return res.status(400).json({ erro: "Campos obrigatórios: tipo e desc" });
  }

  const novoChamado = {
    id: "#00" + proximoId++,
    tipo,
    mod: mod || "Outros",
    urg: urg || "Normal",
    desc,
    status: "open",
    cliente: cliente || "Cliente",
    tec: null,
    data: new Date().toLocaleString("pt-BR").slice(0, 14),
    rating: null,
  };

  chamados.unshift(novoChamado);
  res.status(201).json(novoChamado);
});

// PUT /chamados/:id/status — atualiza status, técnico ou avaliação
app.put("/chamados/:id/status", (req, res) => {
  const chamado = chamados.find((c) => c.id === req.params.id);
  if (!chamado) return res.status(404).json({ erro: "Chamado não encontrado" });

  const { status, tec, rating } = req.body;

  if (status) chamado.status = status;
  if (tec) chamado.tec = tec;
  if (rating !== undefined) chamado.rating = rating;

  res.json(chamado);
});

// DELETE /chamados/:id — remove um chamado
app.delete("/chamados/:id", (req, res) => {
  const index = chamados.findIndex((c) => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ erro: "Chamado não encontrado" });

  chamados.splice(index, 1);
  res.json({ mensagem: "Chamado removido com sucesso" });
});

// ── START ──
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Falcon Vision API rodando na porta ${PORT}`);
});
