// server.js
const express = require("express");
const cors = require("cors");
const sql = require("mssql");

const app = express();
app.use(cors());
app.use(express.json());

// --- CONFIGURAÇÃO DO BANCO DE DADOS ---
// Substitua com suas credenciais do SQL Server
const dbConfig = {
    user: "sa", // ex: sa
    password: "your_password", // sua senha
    server: "localhost", // ex: localhost ou 127.0.0.1
    database: "ZoologicoDB", // o nome do seu banco de dados
    options: {
        encrypt: false, // para uso local; em produção/Azure, use true
        trustServerCertificate: true // para uso local
    }
};

// Tenta conectar ao banco de dados e inicia o servidor
sql.connect(dbConfig).then(pool => {
    console.log("Conectado ao SQL Server");
    app.locals.db = pool; // Disponibiliza o pool de conexões para as rotas
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`Backend rodando na porta ${PORT}`));
}).catch(err => {
    console.error("Erro na conexão com o banco de dados:", err);
    process.exit(1); // Encerra a aplicação se não conseguir conectar
});


/* ---------- Routes ---------- */

// Health check
app.get("/", (req, res) => {
    res.json({ status: "API funcionando e conectada ao SQL Server" });
});

/* ---------- Animais CRUD ---------- */

// GET /animais
app.get("/animais", async (req, res) => {
    try {
        const pool = req.app.locals.db;
        const result = await pool.request().query("SELECT * FROM Animais ORDER BY nome");
        res.json(result.recordset);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erro ao buscar animais" });
    }
});

// GET /animais/:id
app.get("/animais/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const pool = req.app.locals.db;
        const result = await pool.request()
            .input("id", sql.Int, id)
            .query("SELECT * FROM Animais WHERE id = @id");

        if (result.recordset.length === 0) {
            return res.status(404).json({ error: "Animal não encontrado" });
        }
        res.json(result.recordset[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erro ao buscar animal" });
    }
});

// POST /animais
app.post("/animais", async (req, res) => {
    try {
        const { nome, descricao, dataNascimento, especie, habitat, paisOrigem } = req.body;
        if (!nome || !especie) {
            return res.status(400).json({ error: "Nome e espécie são obrigatórios" });
        }

        const pool = req.app.locals.db;
        const result = await pool.request()
            .input("nome", sql.NVarChar, nome)
            .input("descricao", sql.NVarChar, descricao || null)
            .input("dataNascimento", sql.Date, dataNascimento || null)
            .input("especie", sql.NVarChar, especie)
            .input("habitat", sql.NVarChar, habitat || null)
            .input("paisOrigem", sql.NVarChar, paisOrigem || null)
            .query(`
                INSERT INTO Animais (nome, descricao, dataNascimento, especie, habitat, paisOrigem)
                OUTPUT INSERTED.*
                VALUES (@nome, @descricao, @dataNascimento, @especie, @habitat, @paisOrigem)
            `);
        
        res.status(201).json(result.recordset[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erro ao criar animal" });
    }
});

// PUT /animais/:id
app.put("/animais/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { nome, descricao, dataNascimento, especie, habitat, paisOrigem } = req.body;

        const pool = req.app.locals.db;
        const result = await pool.request()
            .input("id", sql.Int, id)
            .input("nome", sql.NVarChar, nome)
            .input("descricao", sql.NVarChar, descricao)
            .input("dataNascimento", sql.Date, dataNascimento)
            .input("especie", sql.NVarChar, especie)
            .input("habitat", sql.NVarChar, habitat)
            .input("paisOrigem", sql.NVarChar, paisOrigem)
            .query(`
                UPDATE Animais SET
                    nome = @nome,
                    descricao = @descricao,
                    dataNascimento = @dataNascimento,
                    especie = @especie,
                    habitat = @habitat,
                    paisOrigem = @paisOrigem
                OUTPUT INSERTED.*
                WHERE id = @id
            `);

        if (result.recordset.length === 0) {
            return res.status(404).json({ error: "Animal não encontrado" });
        }
        res.json(result.recordset[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erro ao atualizar animal" });
    }
});

// DELETE /animais/:id
app.delete("/animais/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const pool = req.app.locals.db;
        const result = await pool.request()
            .input("id", sql.Int, id)
            .query("DELETE FROM Animais WHERE id = @id");

        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({ error: "Animal não encontrado" });
        }
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erro ao deletar animal" });
    }
});


/* ---------- Cuidados CRUD ---------- */

// GET /cuidados
app.get("/cuidados", async (req, res) => {
    try {
        const pool = req.app.locals.db;
        const result = await pool.request().query("SELECT * FROM Cuidados ORDER BY nome");
        res.json(result.recordset);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erro ao buscar cuidados" });
    }
});

// GET /cuidados/:id
app.get("/cuidados/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const pool = req.app.locals.db;
        const result = await pool.request()
            .input("id", sql.Int, id)
            .query("SELECT * FROM Cuidados WHERE id = @id");

        if (result.recordset.length === 0) {
            return res.status(404).json({ error: "Cuidado não encontrado" });
        }
        res.json(result.recordset[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erro ao buscar cuidado" });
    }
});

// POST /cuidados
app.post("/cuidados", async (req, res) => {
    try {
        const { nome, descricao, frequencia } = req.body;
        if (!nome || !frequencia) {
            return res.status(400).json({ error: "Nome e frequência são obrigatórios" });
        }

        const pool = req.app.locals.db;
        const result = await pool.request()
            .input("nome", sql.NVarChar, nome)
            .input("descricao", sql.NVarChar, descricao || null)
            .input("frequencia", sql.NVarChar, frequencia)
            .query(`
                INSERT INTO Cuidados (nome, descricao, frequencia)
                OUTPUT INSERTED.*
                VALUES (@nome, @descricao, @frequencia)
            `);
        
        res.status(201).json(result.recordset[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erro ao criar cuidado" });
    }
});

// PUT /cuidados/:id
app.put("/cuidados/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { nome, descricao, frequencia } = req.body;

        const pool = req.app.locals.db;
        const result = await pool.request()
            .input("id", sql.Int, id)
            .input("nome", sql.NVarChar, nome)
            .input("descricao", sql.NVarChar, descricao)
            .input("frequencia", sql.NVarChar, frequencia)
            .query(`
                UPDATE Cuidados SET
                    nome = @nome,
                    descricao = @descricao,
                    frequencia = @frequencia
                OUTPUT INSERTED.*
                WHERE id = @id
            `);

        if (result.recordset.length === 0) {
            return res.status(404).json({ error: "Cuidado não encontrado" });
        }
        res.json(result.recordset[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erro ao atualizar cuidado" });
    }
});

// DELETE /cuidados/:id
app.delete("/cuidados/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const pool = req.app.locals.db;
        const result = await pool.request()
            .input("id", sql.Int, id)
            .query("DELETE FROM Cuidados WHERE id = @id");

        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({ error: "Cuidado não encontrado" });
        }
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erro ao deletar cuidado" });
    }
});
