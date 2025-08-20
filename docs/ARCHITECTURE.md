# Arquitetura (Frontend Vue)

- **Camadas**:
  - `features/*` agrupam domínio + estado (Pinia) ou hooks (Vue Query).
  - `pages/*` compõem telas por rota.
  - `routes/*` define roteamento e layout raiz.
  - `lib/*` para utilitários/clients (futuro).
- **Estado**:
  - Pinia para estado global simples.
  - Vue Query para dados remotos cacheados.
- **Validação**:
  - Zod valida responses da API (tipos e runtime).
