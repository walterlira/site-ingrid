# Regras de Engenharia & Evolução — Site Ingrid Dias

Este documento define as regras permanentes do repositório para garantir qualidade na **Fase 1** (Site Institucional em React na Vercel) e evolução limpa para a **Fase 2** (Backend, Carrinho de Compras, Checkout e Entrega Digital).

## 1. Stack & Organização
- **Stack Fase 1:** Vite + React 19 + TypeScript (`strict: true`) + Tailwind CSS v4 + React Router v7 + Framer Motion.
- **Arquitetura Modular:**
  - `src/data/` concentra textos institucionais, catálogo de e-books, etapas DMAIC e links configuráveis.
  - `src/types/` define contratos tipados (`ProductBase`, `EbookProduct`, `CartItem`, `CtaAction`).
  - `src/services/ctaActions.ts` abstrai a ação dos botões (hoje Hotmart / WhatsApp / modal informativo; na Fase 2, `add_to_cart` e chamadas de API).
  - `src/features/` é o diretório reservado para os domínios futuros (`cart/`, `checkout/`, `auth/`).

## 2. Design System & Fidelidade Visual
- Proibido usar cores hexadecimais aleatórias fora dos tokens definidos em `src/styles/tokens.css`.
- Tipografia oficial: `Playfair Display` (títulos e destaques em itálico editorial) + `Plus Jakarta Sans` (interface, corpo e micro-labels).
- Todas as seções devem preservar contraste AA, navegação por teclado, foco visível e suporte a `prefers-reduced-motion`.

## 3. Regras de Vercel & Deploy
- `vercel.json` mantém rewrite de SPA (`/(.*) -> /index.html`), cache imutável para `/assets/*` e headers de segurança (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
- Variáveis de ambiente no frontend usam **exclusivamente** o prefixo `VITE_` e contêm apenas dados públicos (links de Hotmart, LinkedIn, WhatsApp).
- Branch `main` publica em Produção; branches de feature (`feat/*`) usam Preview Deployments da Vercel para validação antes do merge.
- Antes de qualquer deploy, `npm run typecheck`, `npm run lint` e `npm run build` devem passar sem erros.

## 4. Regras de Qualidade de Código
- TypeScript estrito (`strict: true`), proibição de `any`.
- Nenhum link externo ou número de WhatsApp deve ficar hardcoded dentro de componentes de UI.
- Links externos abrem sempre com `target="_blank"` e `rel="noopener noreferrer"`.

## 5. Regras Obrigatórias para a Fase 2 (Backend, Carrinho e Vendas)
1. **Segredos somente no servidor:** Chaves de Stripe, Mercado Pago, Asaas, banco de dados e e-mail nunca entram no frontend nem usam prefixo `VITE_`.
2. **Preço validado no backend:** O frontend envia apenas `{ productId, quantity }`; o servidor calcula e confirma o total consultando o banco.
3. **Confirmação exclusiva por Webhook:** A liberação da compra ocorre apenas após webhook assinado pelo gateway de pagamento.
4. **Arquivos pagos fora de `public/`:** PDFs dos e-books ficarão em storage privado (Vercel Blob / Cloudflare R2 / S3) entregues via URL assinada temporária.
5. **LGPD:** Incluir Política de Privacidade e Termos de Uso antes de coletar dados de compra/pagamento.
