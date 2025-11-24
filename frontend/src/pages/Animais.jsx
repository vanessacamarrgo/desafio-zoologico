import { useEffect, useState } from "react";
import { useNavigate, useParams, Link, Routes, Route } from "react-router-dom";
import { AnimaisAPI } from "../services/api";

/* ---------------- LISTA ---------------- */
function AnimaisList() {
  const [lista, setLista] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function carregar() {
    setLoading(true);
    setError(null);
    try {
      const dados = await AnimaisAPI.listar();
      setLista(dados);
    } catch (err) {
      setError(err?.message || "Erro ao carregar animais");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { carregar(); }, []);

  async function deletar(id) {
    if (!confirm("Deseja excluir este animal?")) return;
    try {
      await AnimaisAPI.remover(id);
      await carregar();
    } catch (err) {
      alert("Erro ao excluir: " + (err?.message || JSON.stringify(err)));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Animais</h2>
        <Link to="/animais/novo" className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-95 transition">
          ➕ Novo Animal
        </Link>
      </div>

      {loading && (
        <div className="bg-card p-6 rounded-lg shadow-elegant text-center">Carregando animais...</div>
      )}

      {error && (
        <div className="bg-destructive/10 border border-destructive p-4 rounded">
          <strong>Erro:</strong> {error}
        </div>
      )}

      {!loading && !error && (
        <div className="bg-card p-4 rounded-lg shadow-elegant">
          {lista.length === 0 ? (
            <div className="text-muted-foreground">Nenhum animal cadastrado.</div>
          ) : (
            <ul className="space-y-3">
              {lista.map(a => (
                <li key={a.id} className="flex items-center justify-between gap-4 p-3 border rounded-md bg-[rgba(var(--card)/0.98)]">
                  <div>
                    <div className="text-lg font-medium">{a.nome}</div>
                    <div className="text-sm text-muted-foreground">
                      {a.especie} • {a.habitat || "Habitat não informado"}
                    </div>
                    {a.paisOrigem && <div className="text-sm mt-1 text-muted-foreground">Origem: {a.paisOrigem}</div>}
                  </div>

                  <div className="flex items-center gap-2">
                    <Link to={`/animais/editar/${a.id}`} className="px-3 py-1 rounded-md bg-accent text-accent-foreground hover:opacity-95 transition">
                      Editar
                    </Link>
                    <button onClick={() => deletar(a.id)} className="px-3 py-1 rounded-md bg-destructive text-destructive-foreground hover:opacity-90 transition">
                      Excluir
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------------- FORMULÁRIO ---------------- */
function AnimaisForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [model, setModel] = useState({
    nome: "",
    descricao: "",
    dataNascimento: "",
    especie: "",
    habitat: "",
    paisOrigem: ""
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const data = await AnimaisAPI.obter(id);
        // garantir formato da data se for nulo
        setModel({
          nome: data.nome || "",
          descricao: data.descricao || "",
          dataNascimento: data.dataNascimento || "",
          especie: data.especie || "",
          habitat: data.habitat || "",
          paisOrigem: data.paisOrigem || ""
        });
      } catch (err) {
        setError("Não foi possível carregar o animal.");
      }
    })();
  }, [id]);

  function atualizar(campo, valor) {
    setModel(prev => ({ ...prev, [campo]: valor }));
  }

  async function salvar(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      // validações simples
      if (!model.nome.trim()) throw new Error("Nome é obrigatório");
      if (!model.especie.trim()) throw new Error("Espécie é obrigatória");

      if (id) await AnimaisAPI.atualizar(id, model);
      else await AnimaisAPI.criar(model);

      navigate("/animais");
    } catch (err) {
      setError(err?.message || "Erro ao salvar");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="bg-card p-6 rounded-lg shadow-elegant">
      <h2 className="text-xl font-semibold mb-4">{id ? "Editar Animal" : "Novo Animal"}</h2>

      {error && <div className="mb-4 text-sm text-destructive">{error}</div>}

      <form onSubmit={salvar} className="space-y-3">
        <div>
          <label className="block text-sm mb-1">Nome *</label>
          <input
            className="w-full p-2 rounded-md border border-input"
            value={model.nome}
            onChange={e => atualizar("nome", e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Espécie *</label>
          <input
            className="w-full p-2 rounded-md border border-input"
            value={model.especie}
            onChange={e => atualizar("especie", e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Descrição</label>
          <textarea
            rows="3"
            className="w-full p-2 rounded-md border border-input"
            value={model.descricao}
            onChange={e => atualizar("descricao", e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm mb-1">Data de nascimento</label>
            <input
              type="date"
              className="w-full p-2 rounded-md border border-input"
              value={model.dataNascimento || ""}
              onChange={e => atualizar("dataNascimento", e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Habitat</label>
            <input
              className="w-full p-2 rounded-md border border-input"
              value={model.habitat}
              onChange={e => atualizar("habitat", e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm mb-1">País de origem</label>
          <input
            className="w-full p-2 rounded-md border border-input"
            value={model.paisOrigem}
            onChange={e => atualizar("paisOrigem", e.target.value)}
          />
        </div>

        <div className="flex items-center gap-3 mt-4">
          <button type="submit" disabled={saving} className="px-4 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-95 transition">
            {saving ? "Salvando..." : "Salvar"}
          </button>
          <button type="button" onClick={() => navigate("/animais")} className="px-4 py-2 rounded-md bg-secondary text-secondary-foreground">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

/* ---------------- EXPORTA AS ROTAS ---------------- */
export default function Animais() {
  return (
    <Routes>
      <Route path="/" element={<AnimaisList />} />
      <Route path="/novo" element={<AnimaisForm />} />
      <Route path="/editar/:id" element={<AnimaisForm />} />
    </Routes>
  );
}
