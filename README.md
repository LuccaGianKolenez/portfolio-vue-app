# Portfolio — Vue App (Vue 3 + TypeScript + Vite + Pinia + Vue Router + Vue Query)

Frontend de portfólio em **Vue 3 + TypeScript**, com **Vite**, **Pinia** para estado global, **Vue Router** para rotas e **Vue Query** para cache de dados, além de **testes (Vitest + Vue Testing Library + MSW)** e consumo de **API externa** (JSONPlaceholder). Projeto pensado para **DX forte** e **padrões sênior**: tipagem estrita, validação de dados, camadas simples e scripts úteis.

> Objetivo: servir como referência de **setup moderno** em Vue para portfólio — roteamento, estado global, cache de dados, testes e documentação.

---

## Sumário
- [Stack & Decisões](#stack--decisões)
- [Arquitetura & Convenções](#arquitetura--convenções)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Variáveis de Ambiente](#variáveis-de-ambiente)
- [Como Rodar (Local)](#como-rodar-local)
- [Rotas](#rotas)
- [Estado (Pinia)](#estado-pinia)
- [Dados remotos (Vue Query)](#dados-remotos-vue-query)
- [Testes](#testes)
- [Scripts](#scripts)
- [Troubleshooting](#troubleshooting)

---

## Stack & Decisões
- **Vue 3 + TypeScript + Vite**: build rápido, DX moderna.
- **Pinia**: estado global simples (exemplo `counter`).
- **Vue Router**: rotas SPA.
- **Vue Query** (`@tanstack/vue-query`): cache e revalidação de dados (exemplo `todos`).
- **Zod** (opcional no frontend): validação de respostas da API externa.
- **Vitest + Vue Testing Library + MSW**: testes confiáveis sem depender da internet.

---

## Arquitetura & Convenções
- **Camadas**:
  - `features/*` → domínios (lojas Pinia ou hooks de dados).
  - `pages/*` → telas por rota.
  - `routes/*` → roteamento e layout raiz.
  - `app/*` → configuração global (ex.: Pinia).
  - `lib/*` → utilitários/clients (futuro).
- **Padrões**:
  - Tipagem estrita no TS (`strict: true`).
  - Componentes pequenos e **testáveis**.
  - **Validação** das respostas da API (Zod) para robustez.

---

## Estrutura de Pastas
```
portfolio-vue-app/
├─ public/
│  └─ favicon.svg
├─ src/
│  ├─ app/
│  │  └─ pinia.ts
│  ├─ components/                # (reservado p/ UI components)
│  ├─ features/
│  │  ├─ counter/                # Pinia (exemplo)
│  │  │  ├─ useCounterStore.ts
│  │  │  └─ CounterCard.vue
│  │  └─ todos/                  # Vue Query + API externa
│  │     ├─ api.ts
│  │     ├─ types.ts
│  │     └─ TodosList.vue
│  ├─ pages/
│  │  ├─ HomePage.vue
│  │  ├─ TodosPage.vue
│  │  └─ AboutPage.vue
│  ├─ routes/
│  │  └─ index.ts                # createRouter + rotas
│  ├─ docs/
│  │  └─ openapi.json            # (referência futura)
│  ├─ styles.css
│  ├─ main.ts
│  └─ App.vue
├─ tests/
│  ├─ setup.ts                   # MSW e jest-dom
│  ├─ testServer.ts              # handlers MSW
│  └─ TodosPage.test.ts
├─ docs/
│  ├─ ARCHITECTURE.md
│  ├─ LOCAL_DEV.md
│  └─ TESTING.md
├─ .env.example
├─ index.html
├─ tsconfig.json
├─ vite.config.ts
├─ package.json
└─ README.md
```

---

## Variáveis de Ambiente
Crie `.env` a partir do `.env.example`:

```env
# Base URL para API externa
VITE_API_BASE_URL=https://jsonplaceholder.typicode.com

# Habilitar devtools do Vue Query
VITE_RQ_DEVTOOLS=true
```

> Somente variáveis prefixadas com **`VITE_`** são expostas ao client pelo Vite.

---

## Como Rodar (Local)

```bash
pnpm install
cp .env.example .env
pnpm dev
# http://localhost:5173
```

Build/preview de produção:
```bash
pnpm build
pnpm preview
```

Checagem de tipos:
```bash
pnpm typecheck
```

---

## Rotas
- `/` — Home (demonstra **Pinia** com Counter).
- `/todos` — Lista de todos (**Vue Query** + API externa).
- `/about` — Página informativa.

---

## Estado (Pinia)
- `features/counter/useCounterStore.ts` define ações `inc`, `dec`, `addBy(n)`.
- `CounterCard.vue` consome a store via `useCounterStore()`.

Exemplo:
```ts
const c = useCounterStore();
c.inc();
```

---

## Dados remotos (Vue Query)
- `features/todos/api.ts` consome **JSONPlaceholder** usando `fetch` e valida com Zod.
- `TodosList.vue` usa `useQuery` e exibe loading/error/data.

Trocar a API:
```env
# .env
VITE_API_BASE_URL=https://minha.api.com
```

---

## Testes
- **Vitest + Vue Testing Library + MSW** para testes de UI e network.
- `tests/testServer.ts` intercepta `/todos` e retorna dados mockados.
- `tests/TodosPage.test.ts` verifica renderização assíncrona.

Executar testes:
```bash
pnpm test           # modo run
pnpm test:watch     # modo watch
```

---

## Scripts
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest",
    "typecheck": "tsc -p tsconfig.json --noEmit"
  }
}
```

---

## Troubleshooting
**Erro de CORS ao trocar API**  
→ Ajuste CORS no backend ou use um proxy de dev (config do Vite) se necessário.

**Falha em requests nos testes**  
→ MSW não interceptou: confira `tests/setup.ts` e `testServer.ts`.

**Tipos TS quebrando build**  
→ Rode `pnpm typecheck` e corrija; evite `any` sem necessidade.

