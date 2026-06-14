const API_URL = "http://192.168.15.7:5000";

export async function conectarCarregador(usuario, carregador, session) {
  const resposta = await fetch(`${API_URL}/api/conectar`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      usuario,
      carregador,
      potencia: session.power,
      energia: session.energy,
      tempo: session.time,
      valor: session.price,
      progresso: session.progress,
      autonomia: session.range,
    }),
  });

  return resposta.json();
}

export async function aprovarPagamento(usuario, carregador) {
  const resposta = await fetch(`${API_URL}/api/pagamento`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      usuario,
      carregador,
      pagamento: "aprovado",
    }),
  });

  return resposta.json();
}