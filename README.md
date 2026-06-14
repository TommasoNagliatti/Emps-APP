# EMPS APP

Energy Management and Payment Solution

Projeto desenvolvido para o EV Challenge 2026 em parceria com a FIAP e GoodWe.

---

# Sobre o Projeto

O EMPS (Energy Management and Payment Solution) é uma solução voltada para gerenciamento, monitoramento e monetização de estações de carregamento para veículos elétricos.

O objetivo do projeto é demonstrar uma arquitetura integrada composta por:

* Aplicativo móvel para o usuário final;
* Backend central para comunicação dos sistemas;
* Dashboard administrativo EMPS SEMS+;
* Simulação de carregamento e pagamento;
* Integração entre usuário, carregador e operador da estação.

---

# Arquitetura da Solução

```text
EMPS APP
     ↓
 API Flask
     ↓
EMPS SEMS+
```

O aplicativo envia informações para uma API central.

A API armazena o estado dos carregadores.

O dashboard administrativo consulta a API e exibe os dados operacionais em tempo real.

---

# Tecnologias Utilizadas

## Frontend Mobile

* React Native
* Expo Go
* JavaScript

## Backend

* Python
* Flask
* Flask-CORS

## Comunicação

* HTTP
* REST API
* JSON

---

# Funcionalidades do Aplicativo

## Seleção de Carregador

O usuário pode selecionar um carregador disponível.

Carregadores simulados:

* Carregador 01
* Carregador 02
* Carregador 03

Cada carregador possui:

* modelo;
* potência;
* conector;
* localização.

---

## Conexão do Veículo

Ao selecionar um carregador:

* o usuário é identificado como #usuario1;
* uma sessão de carregamento é criada;
* dados simulados são gerados automaticamente;
* as informações são enviadas para a API.

Exemplo:

```json
{
  "usuario": "#usuario1",
  "carregador": "Carregador 01",
  "potencia": "24 kW",
  "energia": "18 kWh",
  "tempo": "50 minutos",
  "valor": "R$ 27,00"
}
```

---

## Dashboard de Carregamento

Após a conexão, o aplicativo apresenta:

* potência;
* energia consumida;
* tempo estimado;
* valor da recarga;
* progresso do carregamento;
* autonomia estimada.

---

## Pagamento

O pagamento é simulado para fins acadêmicos.

Ao clicar em "Pagar":

* o pagamento é aprovado;
* o backend atualiza o status;
* o carregamento é liberado.

---

# API REST

A API central é responsável pela comunicação entre os sistemas.

Arquivo principal:

```text
backend/app.py
```

---

## POST /api/conectar

Registra a conexão do usuário ao carregador.

Exemplo:

```json
{
  "usuario": "#usuario1",
  "carregador": "Carregador 01",
  "potencia": "24 kW",
  "energia": "18 kWh"
}
```

---

## POST /api/pagamento

Aprova o pagamento da sessão.

Exemplo:

```json
{
  "usuario": "#usuario1",
  "carregador": "Carregador 01",
  "pagamento": "aprovado"
}
```

---

## GET /api/status

Retorna o estado atual dos carregadores.

Exemplo:

```json
{
  "Carregador 01": {
    "usuario": "#usuario1",
    "status": "carregamento liberado",
    "pagamento": "aprovado",
    "potencia": "24 kW",
    "energia": "18 kWh"
  }
}
```

---

## POST /api/reset

Reinicia todos os carregadores para o estado inicial.

---

# Estrutura do Projeto

```text
emps-mobile-app
│
├── assets
│
├── backend
│   └── app.py
│
├── services
│   └── api.js
│
├── App.js
├── package.json
├── app.json
└── README.md
```

---

# Fluxo Operacional

1. Usuário seleciona um carregador.
2. Aplicativo gera uma sessão de carregamento.
3. Aplicativo envia os dados para a API.
4. API registra a conexão.
5. Usuário realiza o pagamento.
6. API aprova o pagamento.
7. Carregamento é liberado.
8. Dashboard administrativo consulta a API.
9. Operador acompanha a sessão em tempo real.

---

# Integração com EMPS SEMS+

O EMPS SEMS+ utilizará a rota:

```text
GET /api/status
```

para monitorar:

* usuários conectados;
* carregadores ativos;
* status de pagamento;
* potência;
* energia;
* progresso;
* autonomia.

Essa arquitetura permite a integração entre aplicativo, backend e dashboard administrativo.

---

# Objetivo Acadêmico

Este projeto foi desenvolvido como Prova de Conceito (POC) para o EV Challenge 2026.

O foco da solução é demonstrar:

* integração entre sistemas;
* automação operacional;
* comunicação entre aplicativo e backend;
* gerenciamento de carregamento;
* monetização de recargas;
* arquitetura escalável para expansão futura.

---

# Instalação e Execução

## Pré-requisitos

Instale os seguintes softwares:

* Node.js
* npm
* Python 3
* Expo Go (Android ou iOS)

---

## Clonar o Repositório

```bash
git clone https://github.com/TommasoNagliatti/Emps-APP.git

cd Emps-APP
```

---

## Instalar Dependências do Aplicativo

```bash
npm install
```

---

# Executando o Aplicativo

Inicie o Expo:

```bash
npx expo start
```

ou

```bash
npm start
```

O Expo abrirá automaticamente.

Escaneie o QR Code com o aplicativo Expo Go instalado no celular.

---

# Executando a API Flask

Entre na pasta backend:

```bash
cd backend
```

Instale as dependências:

```bash
py -m pip install flask flask-cors
```

Execute a API:

```bash
py app.py
```

A saída deverá ser semelhante a:

```text
Running on http://127.0.0.1:5000
Running on http://192.168.X.X:5000
```

---

# Configuração do IP

No arquivo:

```text
services/api.js
```

configure o IP local da máquina:

```javascript
const API_URL = "http://192.168.X.X:5000";
```

Substitua pelo IP exibido ao executar o Flask.

Exemplo:

```javascript
const API_URL = "http://192.168.15.7:5000";
```

IMPORTANTE:

O celular e o computador devem estar conectados na mesma rede Wi-Fi.

---

# Como Testar a Integração

## 1. Inicie a API Flask

```bash
cd backend
py app.py
```

---

## 2. Inicie o Expo

```bash
npm start
```

---

## 3. Abra o aplicativo

No Expo Go:

* selecione um carregador;
* clique em Conectar.

A API registrará:

```json
{
  "usuario": "#usuario1",
  "status": "conectado"
}
```

---

## 4. Realize o pagamento

Clique em:

```text
Pagar
```

A API atualizará:

```json
{
  "pagamento": "aprovado",
  "status": "carregamento liberado"
}
```

---

## 5. Consultar o estado atual

Abra:

```text
http://localhost:5000/api/status
```

para visualizar:

* usuário conectado;
* carregador utilizado;
* potência;
* energia;
* tempo;
* autonomia;
* valor;
* status da sessão.

---

# Reiniciar a Demonstração

Para reiniciar os dados da API:

```text
POST /api/reset
```

ou reinicie o servidor Flask.
