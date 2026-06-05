import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import InstitutionalLayout from "@/components/InstitutionalLayout";
import ScrollToTop from "@/components/ScrollToTop";
import Home from "./pages/Home";
import Produto from "./pages/Produto";
import Blog from "./pages/Blog";
import Farmacias from "./pages/Farmacias";
import DepoimentosPage from "./pages/DepoimentosPage";
import Contato from "./pages/Contato";
import Vendas from "./pages/Vendas";
import Cart from "./pages/Cart";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";
import NotFound from "./pages/NotFound";

import { CartProvider } from "./hooks/useCart";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Institutional pages with shared layout */}
          <Route element={<InstitutionalLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/produto" element={<Produto />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/farmacias" element={<Farmacias />} />
            <Route path="/depoimentos" element={<DepoimentosPage />} />
            <Route path="/contato" element={<Contato />} />
          </Route>

          {/* Sales page (standalone, keeps its own header/footer) */}
          <Route path="/vendas" element={<Vendas />} />
          <Route path="/carrinho" element={<Cart />} />

          {/* Legal pages */}
          <Route path="/politica-de-privacidade" element={<PrivacyPolicy />} />
          <Route path="/termos-de-uso" element={<TermsOfUse />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
        </TooltipProvider>
      </CartProvider>
    </QueryClientProvider>
);

export default App;
