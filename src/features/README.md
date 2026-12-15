# Diretório `src/features/` — Reservado para a Fase 2

Este diretório organiza os domínios funcionais que entrarão na **Fase 2** da plataforma, sem precisar alterar o layout da Fase 1:

- `cart/` — Estado do carrinho (Zustand ou Context API + persistência em `localStorage`) e Drawer lateral acionado pelo slot reservado no `Navbar.tsx`.
- `checkout/` — Fluxo de pagamento (Pix / Cartão via gateway no backend) e página `/obrigado`.
- `auth/` — Área do cliente para acesso aos e-books adquiridos via URLs assinadas temporárias.

Para ativar o carrinho em um produto, basta alterar o `mode` da ação do produto em `src/data/catalog.ts` para `'add_to_cart'` e conectar o store em `src/services/ctaActions.ts`.
