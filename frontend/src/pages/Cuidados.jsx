import { useEffect, useState } from "react";
import { useNavigate, useParams, Link, Routes, Route } from "react-router-dom";
import { CuidadosAPI } from "../services/api";

/* ---------------- LISTA ---------------- */
function CuidadosList() {
  const [lista, setLista] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function carregar() {
    setLoading(true);
    setError(null);
    try {
      const dados = await CuidadosAPI.listar();
      setLista(dados);
    } catch (err) {
      setError(err?.message || "Erro ao carregar cuidados");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { carregar(); }, []);

  async function deletar(id) {
    if (!confirm("Deseja excluir este cuidado?")) return;
    try {
      await CuidadosAPI.remover(id);
      await carregar();
    } catch (err) {
      alert("Erro ao excluir: " + (err?.message || JSON.stringify(err)));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Cuidados</h2>
        <Link to="/cuidados/novo" className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-95 transition">
          ➕ Novo Cuidado
        </Link>
      </div>

      {loading && <div className="bg-card p-6 rounded-lg shadow-elegant text-center">Carregando cuidados...</div>}

      {error && <div className="bg-destructive/10 border border-destructive p-4 rounded"><strong>Erro:</strong> {error}</div>}

      {!loading && !error && (
        <div className="bg-card p-4 rounded-lg shadow-elegant">
          {lista.length === 0 ? (
            <div className="text-muted-foreground">Nenhum cuidado cadastrado.</div>
          ) : (
            <ul className="space-y-3">
              {lista.map(c => (
                <li key={c.id} className="flex items-center justify-between gap-4 p-3 border rounded-md bg-[rgba(var(--card)/0.98)]">
                  <div>
                    <div className="text-lg font-medium">{c.nome}</div>
                    <div className="text-sm text-muted-foreground">{c.descricao || "Sem descrição"}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="text-sm text-muted-foreground mr-3">{c.frequencia}</div>
                    <Link to={`/cuidados/editar/${c.id}`} className="px-3 py-1 rounded-md bg-accent text-accent-foreground hover:opacity-95 transition">
                      Editar
                    </Link>
                    <button onClick={() => deletar(c.id)} className="px-3 py-1 rounded-md bg-destructive text-destructive-foreground hover:opacity-90 transition">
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
function CuidadosForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [model, setModel] = useState({
    nome: "",
    descricao: "",
    frequencia: ""
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const data = await CuidadosAPI.obter(id);
        setModel({
          nome: data.nome || "",
          descricao: data.descricao || "",
          frequencia: data.frequencia || ""
        });
      } catch (err) {
        setError("Não foi possível carregar o cuidado.");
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
      if (!model.nome.trim()) throw new Error("Nome é obrigatório");
      if (!model.frequencia) throw new Error("Frequência é obrigatória");

      if (id) await CuidadosAPI.atualizar(id, model);
      else await CuidadosAPI.criar(model);

      navigate("/cuidados");
    } catch (err) {
      setError(err?.message || "Erro ao salvar");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="bg-card p-6 rounded-lg shadow-elegant">
      <h2 className="text-xl font-semibold mb-4">{id ? "Editar Cuidado" : "Novo Cuidado"}</h2>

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
          <label className="block text-sm mb-1">Descrição</label>
          <textarea
            rows="3"
            className="w-full p-2 rounded-md border border-input"
            value={model.descricao}
            onChange={e => atualizar("descricao", e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Frequência *</label>
          <select
            required
            value={model.frequencia}
            onChange={e => atualizar("frequencia", e.target.value)}
            className="w-full p-2 rounded-md border border-input"
          >
            <option value="">Selecione...</option>
            <option value="Diária">Diária</option>
            <option value="Semanal">Semanal</option>
            <option value="Mensal">Mensal</option>
          </select>
        </div>

        <div className="flex items-center gap-3 mt-4">
          <button type="submit" disabled={saving} className="px-4 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-95 transition">
            {saving ? "Salvando..." : "Salvar"}
          </button>
          <button type="button" onClick={() => navigate("/cuidados")} className="px-4 py-2 rounded-md bg-secondary text-secondary-foreground">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

/* ---------------- EXPORTA ROTAS ---------------- */
export default function Cuidados() {
  return (
    <Routes>
      <Route path="/" element={<CuidadosList />} />
      <Route path="/novo" element={<CuidadosForm />} />
      <Route path="/editar/:id" element={<CuidadosForm />} />
    </Routes>
  );
}
