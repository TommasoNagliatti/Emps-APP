# EMPS App - Sprint 1

Protótipo mobile funcional em React Native/Expo para demonstrar o fluxo de uso de um carregador de veículos elétricos.

## O que o app possui

- Usuário fixo `#usuario1`
- Lista de carregadores disponíveis
- Conexão com carregador
- Envio visual de sinal ao EMPS Site
- Sessão de recarga com cenário aleatório
- Resumo de recarga em dashboard premium
- Pagamento simulado, sem gateway externo
- Mensagem de pagamento processado
- Mensagem final: `Recarga liberada com sucesso`
- Imagem local do carregador GoodWe GW60K-HCA
- Animações simples com React Native
- Barra inferior visual com Início, Estações, Carteira e Perfil
- Atalhos visuais para Mapa, Histórico, Pagamento e Ajuda

## Como rodar o app

Instale as dependências:

```bash
npm install
```

Inicie o Expo:

```bash
npx expo start -c --tunnel
```

Depois, leia o QR Code pelo app Expo Go no celular Android.

## Observações da Sprint

- O app não usa backend, banco de dados, API externa, mapa real ou gateway de pagamento.
- O pagamento é apenas uma simulação visual.
- Não há login, cadastro, histórico real de pagamentos ou comunicação real com carregadores.
