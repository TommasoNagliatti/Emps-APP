from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

carregadores = {
    "Carregador 01": {
        "usuario": None,
        "status": "disponivel",
        "pagamento": "pendente",
        "potencia": None,
        "energia": None,
        "tempo": None,
        "valor": None,
        "progresso": None,
        "autonomia": None
    },
    "Carregador 02": {
        "usuario": None,
        "status": "disponivel",
        "pagamento": "pendente",
        "potencia": None,
        "energia": None,
        "tempo": None,
        "valor": None,
        "progresso": None,
        "autonomia": None
    },
    "Carregador 03": {
        "usuario": None,
        "status": "disponivel",
        "pagamento": "pendente",
        "potencia": None,
        "energia": None,
        "tempo": None,
        "valor": None,
        "progresso": None,
        "autonomia": None
    }
}


def valor_para_numero(valor):
    if not valor:
        return 0
    return float(
        str(valor)
        .replace("R$", "")
        .replace(".", "")
        .replace(",", ".")
        .strip()
    )


def energia_para_numero(energia):
    if not energia:
        return 0
    return float(str(energia).replace("kWh", "").strip())


@app.route("/api/conectar", methods=["POST"])
def conectar():
    dados = request.get_json()
    carregador = dados["carregador"]

    carregadores[carregador]["usuario"] = dados["usuario"]
    carregadores[carregador]["status"] = "conectado"
    carregadores[carregador]["pagamento"] = "pendente"
    carregadores[carregador]["potencia"] = dados.get("potencia")
    carregadores[carregador]["energia"] = dados.get("energia")
    carregadores[carregador]["tempo"] = dados.get("tempo")
    carregadores[carregador]["valor"] = dados.get("valor")
    carregadores[carregador]["progresso"] = dados.get("progresso")
    carregadores[carregador]["autonomia"] = dados.get("autonomia")

    return jsonify({
        "mensagem": "Conexão realizada",
        "dados": carregadores[carregador]
    })


@app.route("/api/pagamento", methods=["POST"])
def pagamento():
    dados = request.get_json()
    carregador = dados["carregador"]

    carregadores[carregador]["pagamento"] = "aprovado"
    carregadores[carregador]["status"] = "carregamento liberado"

    return jsonify({
        "mensagem": "Pagamento aprovado",
        "dados": carregadores[carregador]
    })


@app.route("/api/status", methods=["GET"])
def status():
    return jsonify(carregadores)


@app.route("/api/carregadores", methods=["GET"])
def listar_carregadores():
    lista = []

    for nome, dados in carregadores.items():
        lista.append({
            "id": nome,
            "nome": nome,
            "modelo": "GW60K-HCA",
            "conector": "CCS2",
            "potencia": dados.get("potencia") or "22 kW",
            "estacao": "Alto do Ipiranga",
            "status": dados["status"],
            "usuario": dados["usuario"],
            "pagamento": dados["pagamento"],
            "energia": dados["energia"],
            "tempo": dados["tempo"],
            "valor": dados["valor"],
            "progresso": dados["progresso"],
            "autonomia": dados["autonomia"]
        })

    return jsonify(lista)


@app.route("/api/sessoes", methods=["GET"])
def listar_sessoes():
    sessoes = []

    for nome, dados in carregadores.items():
        if dados["usuario"]:
            sessoes.append({
                "id": nome,
                "usuario": dados["usuario"],
                "carregador": nome,
                "status": dados["status"],
                "pagamento": dados["pagamento"],
                "potencia": dados["potencia"],
                "energia": dados["energia"],
                "tempo": dados["tempo"],
                "valor": dados["valor"],
                "progresso": dados["progresso"],
                "autonomia": dados["autonomia"]
            })

    return jsonify(sessoes)


@app.route("/api/pagamentos", methods=["GET"])
def listar_pagamentos():
    pagamentos = []

    for nome, dados in carregadores.items():
        if dados["pagamento"] == "aprovado":
            pagamentos.append({
                "id": nome,
                "usuario": dados["usuario"],
                "carregador": nome,
                "valor": dados["valor"],
                "status": "aprovado",
                "metodo": "pré-pago",
                "data": "Hoje"
            })

    return jsonify(pagamentos)


@app.route("/api/dashboard", methods=["GET"])
def dashboard():
    receita_total = 0
    energia_total = 0
    total_sessoes = 0
    sessoes_ativas = 0
    pagamentos_aprovados = 0

    for dados in carregadores.values():
        if dados["usuario"]:
            total_sessoes += 1

        if dados["status"] in ["conectado", "carregamento liberado"]:
            sessoes_ativas += 1

        if dados["pagamento"] == "aprovado":
            pagamentos_aprovados += 1
            receita_total += valor_para_numero(dados["valor"])

        energia_total += energia_para_numero(dados["energia"])

    return jsonify({
        "receitaTotal": receita_total,
        "energiaTotal": energia_total,
        "totalSessoes": total_sessoes,
        "sessoesAtivas": sessoes_ativas,
        "sessoesFinalizadas": pagamentos_aprovados,
        "pagamentosAprovados": pagamentos_aprovados,
        "carregadores": list(carregadores.values()),
        "ultimasSessoes": [],
        "ultimosPagamentos": []
    })


@app.route("/api/reset", methods=["POST"])
def reset():
    for carregador in carregadores:
        carregadores[carregador] = {
            "usuario": None,
            "status": "disponivel",
            "pagamento": "pendente",
            "potencia": None,
            "energia": None,
            "tempo": None,
            "valor": None,
            "progresso": None,
            "autonomia": None
        }

    return jsonify({
        "mensagem": "Sistema resetado",
        "dados": carregadores
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)