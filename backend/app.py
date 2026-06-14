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
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )