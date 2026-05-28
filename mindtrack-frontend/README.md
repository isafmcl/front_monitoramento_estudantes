# MindTrack Frontend

**Aplicativo móvel do MindTrack desenvolvido com React Native e Expo.**

Este projeto traz a interface de registro de bem-estar, histórico de desempenho e autenticação em uma arquitetura em camadas inspirada no **DAS §4.3**.

---

## ✨ O que tem aqui

- Interface de login e cadastro
- Registros de humor, sono, alimentação, atividade física, atividade acadêmica e interação social
- Dashboard com pontuação e alertas
- Histórico de registros com filtros de tempo
- Consumo de API via Axios com JWT e AsyncStorage
- Estrutura de código organizada por camadas: `domain`, `application`, `infrastructure` e `presentation`

---

## 📁 Estrutura principal

```
src/
├── application/                  # Regras de aplicação e hooks reutilizáveis
├── domain/                       # Modelos de domínio e valores estáticos
├── infrastructure/               # API, armazenamento local e suporte técnico
├── presentation/                 # Telas, componentes UI e navegação
└── shared/                       # Estilos, utilitários e constantes
```

---

## 🚀 Pré-requisitos

- Node.js 18+ instalado
- Expo CLI (opcional): `npm install -g expo`
- Expo Go no celular ou emulador configurado

---

## 🛠️ Instalação

Abra o terminal na pasta:

```bash
cd mindtrack-frontend/mindtrack-frontend
npm install
```

---

## 🔧 Configuração do backend

Ajuste a URL do backend em `app.json` dentro de `expo.extra.apiUrl`.

Use uma das opções abaixo:

- `http://localhost:3000` — para rodar no navegador
- `http://10.0.2.2:3000` — emulador Android
- `http://<SEU_IP_LOCAL>:3000` — celular físico na mesma rede Wi-Fi

---

## ▶️ Como executar

```bash
npm start
```

Depois, escolha uma opção:

- `w` → abrir no navegador
- `a` → abrir no emulador Android
- `i` → abrir no emulador iOS

---

## 🌐 Rodando na web

Para usar o modo web, o backend deve estar rodando.

```bash
npm run web
```

O app abre em uma janela com estilo mobile e o Metro faz proxy das chamadas para `/api`.

---

## 📌 Componentes principais

- `TelaLogin.js` — login de usuário
- `TelaCadastro.js` — cadastro de conta
- `TelaHome.js` — visão geral de pontuação e alertas
- `TelaHistorico.js` — histórico de registros
- `TelaHumor.js`, `TelaSono.js`, `TelaAlimentacao.js`, `TelaAtividadeFisica.js`, `TelaAtividadeAcademica.js`, `TelaInteracaoSocial.js` — telas de registro
- `Botao.js`, `Input.js`, `OpcaoCard.js` — componentes reutilizáveis

---

## 🧩 Principais conceitos aplicados

- **SRP**: responsabilidades separadas entre serviços, telas e utilitários
- **DRY**: hooks reutilizáveis como `useRegistroSubmit`
- **DIP**: implementação de API centralizada em `src/infrastructure/api/client.js`
- **Organização modular**: cada camada tem papel definido no fluxo da aplicação

---

## ✅ Observações finais

- O projeto é privado ao Expo (`private: true` no `package.json`)
- Garanta que o backend do MindTrack esteja disponível em `porta 3000`
- Para testar no celular físico, use o QR Code do Expo e a mesma rede Wi-Fi

---

## 📚 Recursos úteis

- `package.json` — dependências e scripts Expo
- `app.json` — configuração do app e variáveis extras
- `src/shared/constants/apiConfig.js` — endpoints usados pelo frontend

---

Se quiser, posso também criar um arquivo `README` na raiz do workspace e inicializar o repositório Git para você. Boa sorte com o MindTrack!