# Site Ingrid Dias — Gestão Hospitalar & Lean Six Sigma

Aplicação React (**Vite + TypeScript + Tailwind CSS v4**) construída com base no slide editorial da Ingrid Dias, otimizada para hospedagem na **Vercel** e estruturada para evoluir na Fase 2 para carrinho de compras, checkout e entrega digital de e-books.

Consulte [RULES.md](./RULES.md) para todas as regras de arquitetura, segurança e evolução.

## Como rodar localmente

```bash
npm install
npm run dev
```

## Como configurar links reais (Hotmart, LinkedIn, WhatsApp)

1. Copie `.env.example` para `.env.local`:
   ```bash
   copy .env.example .env.local
   ```
2. Preencha as variáveis:
   - `VITE_HOTMART_NR01_URL`: link da página do e-book **NR 01 na Prática** na Hotmart.
   - `VITE_HOTMART_MENTE_URL`: link do e-book **Mente de um Gestor** (se ficar vazio, exibe um modal elegante de *"Em breve"*).
   - `VITE_LINKEDIN_URL`: URL do perfil da Ingrid Dias no LinkedIn.
   - `VITE_WHATSAPP_NUMBER`: número com DDI + DDD sem espaços (ex.: `5511999999999`) para o botão de Consultorias.
   - `VITE_CONSULTANCY_URL` *(opcional)*: se preferir redirecionar para Calendly / Cal.com.

## Como trocar a foto da Ingrid Dias

1. Salve a foto original otimizada (ex.: `ingrid-dias.webp` ou `ingrid-dias.jpg`) em `src/assets/images/`.
2. Atualize o `import` da imagem em `src/data/profile.ts` — ela será aplicada automaticamente no Header, Hero e Card do LinkedIn.

## Deploy na Vercel

1. Conecte o repositório na [Vercel](https://vercel.com/).
2. O arquivo `vercel.json` já configura build Vite, SPA rewrites e headers de segurança.
3. Adicione as mesmas variáveis `VITE_*` em **Project Settings → Environment Variables**.

## Scripts úteis

- `npm run dev` — servidor de desenvolvimento
- `npm run typecheck` — checagem estrita de tipos TypeScript
- `npm run lint` — verificação ESLint
- `npm run build` — build de produção validado
