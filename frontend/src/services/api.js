const BASE = "http://localhost:3000";

async function request(url, method = "GET", data) {
  const options = {
    method,
    headers: { "Content-Type": "application/json" }
  };

  if (data) options.body = JSON.stringify(data);

  const res = await fetch(BASE + url, options);

  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    const text = await res.text();
    throw new Error("Resposta não é JSON: " + text);
  }

  if (!res.ok) {
    const err = await res.json();
    throw err;
  }

  return res.json();
}

/* ----------- ANIMAIS ----------- */
export const AnimaisAPI = {
  listar: () => request("/animais"),
  criar: (data) => request("/animais", "POST", data),
  obter: (id) => request(`/animais/${id}`),
  atualizar: (id, data) => request(`/animais/${id}`, "PUT", data),
  remover: (id) => request(`/animais/${id}`, "DELETE")
};

/* ----------- CUIDADOS ----------- */
export const CuidadosAPI = {
  listar: () => request("/cuidados"),
  criar: (data) => request("/cuidados", "POST", data),
  obter: (id) => request(`/cuidados/${id}`),
  atualizar: (id, data) => request(`/cuidados/${id}`, "PUT", data),
  remover: (id) => request(`/cuidados/${id}`, "DELETE")
};
