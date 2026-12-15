import { Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from './HomePage';

/**
 * Roteamento preparado para crescer na Fase 2:
 * - `/ebook/:slug` (página dedicada de vendas)
 * - `/checkout` (carrinho e pagamento)
 * - `/obrigado` (confirmação e entrega do e-book)
 * - `/privacidade` (LGPD)
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
