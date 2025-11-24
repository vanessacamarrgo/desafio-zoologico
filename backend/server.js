// server.js
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const DATA_DIR = path.join(__dirname, "data");
const ANIMAIS_FILE = path.join(DATA_DIR, "animais.json");
const CUIDADOS_FILE = path.join(DATA_DIR, "cuidados.json");

// Ensure data folder and files exist
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
if (!fs.existsSync(ANIMAIS_FILE)) fs.writeFileSync(ANIMAIS_FILE, "[]");
if (!fs.existsSync(CUIDADOS_FILE)) fs.writeFileSync(CUIDADOS_FILE, "[]");

function readJson(file) {
  try {
    const raw = fs.readFileSync(file, "utf8");
    return JSON.parse(raw || "[]");
  } catch (err) {
    console.error("Erro lendo JSON:", file, err);
    return [];
  }
}

function writeJson(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf8");
}

// Helper to generate incremental id
function nextId(items) {
  return items.length ? Math.max(...items.map(i => i.id)) + 1 : 1;
}

/* ---------- Routes ---------- */

// Health check
app.get("/", (req, res) => {
  res.json({ status: "API funcionando" });
});

/* ---------- Animais CRUD ---------- */

// GET /animais
app.get("/animais", (req, res) => {
  const animais = readJson(ANIMAIS_FILE);
  res.json(animais);
});

// GET /animais/:id
app.get("/animais/:id", (req, res) => {
  const id = Number(req.params.id);
  const animais = readJson(ANIMAIS_FILE);
  const item = animais.find(a => a.id === id);
  if (!item) return res.status(404).json({ error: "Animal não encontrado" });
  res.json(item);
});

// POST /animais
app.post("/animais", (req, res) => {
  const { nome, descricao, dataNascimento, especie, habitat, paisOrigem } = req.body;
  if (!nome || !especie) return res.status(400).json({ error: "Nome e espécie são obrigatórios" });

  const animais = readJson(ANIMAIS_FILE);
  const novo = {
    id: nextId(animais),
    nome,
    descricao: descricao || "",
    dataNascimento: dataNascimento || null,
    especie,
    habitat: habitat || "",
    paisOrigem: paisOrigem || ""
  };
  animais.push(novo);
  writeJson(ANIMAIS_FILE, animais);
  res.status(201).json(novo);
});

// PUT /animais/:id
app.put("/animais/:id", (req, res) => {
  const id = Number(req.params.id);
  const animais = readJson(ANIMAIS_FILE);
  const idx = animais.findIndex(a => a.id === id);
  if (idx === -1) return res.status(404).json({ error: "Animal não encontrado" });

  const updated = { ...animais[idx], ...req.body, id };
  animais[idx] = updated;
  writeJson(ANIMAIS_FILE, animais);
  res.json(updated);
});

// DELETE /animais/:id
app.delete("/animais/:id", (req, res) => {
  const id = Number(req.params.id);
  let animais = readJson(ANIMAIS_FILE);
  const found = animais.some(a => a.id === id);
  if (!found) return res.status(404).json({ error: "Animal não encontrado" });
  animais = animais.filter(a => a.id !== id);
  writeJson(ANIMAIS_FILE, animais);
  res.json({ success: true });
});

/* ---------- Cuidados CRUD (mesma estrutura) ---------- */

app.get("/cuidados", (req, res) => {
  const cuidados = readJson(CUIDADOS_FILE);
  res.json(cuidados);
});

app.get("/cuidados/:id", (req, res) => {
  const id = Number(req.params.id);
  const cuidados = readJson(CUIDADOS_FILE);
  const item = cuidados.find(c => c.id === id);
  if (!item) return res.status(404).json({ error: "Cuidado não encontrado" });
  res.json(item);
});

app.post("/cuidados", (req, res) => {
  const { nome, descricao, frequencia } = req.body;
  if (!nome || !frequencia) return res.status(400).json({ error: "Nome e frequência são obrigatórios" });

  const cuidados = readJson(CUIDADOS_FILE);
  const novo = {
    id: nextId(cuidados),
    nome,
    descricao: descricao || "",
    frequencia
  };
  cuidados.push(novo);
  writeJson(CUIDADOS_FILE, cuidados);
  res.status(201).json(novo);
});

app.put("/cuidados/:id", (req, res) => {
  const id = Number(req.params.id);
  const cuidados = readJson(CUIDADOS_FILE);
  const idx = cuidados.findIndex(c => c.id === id);
  if (idx === -1) return res.status(404).json({ error: "Cuidado não encontrado" });

  const updated = { ...cuidados[idx], ...req.body, id };
  cuidados[idx] = updated;
  writeJson(CUIDADOS_FILE, cuidados);
  res.json(updated);
});

app.delete("/cuidados/:id", (req, res) => {
  const id = Number(req.params.id);
  let cuidados = readJson(CUIDADOS_FILE);
  const found = cuidados.some(c => c.id === id);
  if (!found) return res.status(404).json({ error: "Cuidado não encontrado" });
  cuidados = cuidados.filter(c => c.id !== id);
  writeJson(CUIDADOS_FILE, cuidados);
  res.json({ success: true });
});

/* ---------- Start server ---------- */

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend rodando na porta ${PORT}`));
