import { useState, useEffect } from "react";
import whatsappIcon from "@/assets/whatsapp-icon.png";
import { AnimatePresence, motion } from "framer-motion";

const WhatsAppButton = () => {
  const [showTooltip, setShowTooltip] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const checkCart = () => {
      const isOpen = document.documentElement.getAttribute("data-cart-open") === "true";
      setIsCartOpen(isOpen);
    };

    // Initial check
    checkCart();

    // Use MutationObserver to watch for attribute changes
    const observer = new MutationObserver(checkCart);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-cart-open"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {!isCartOpen && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3"
        >
          {showTooltip && (
            <div className="relative bg-card text-foreground text-sm px-4 py-2 rounded-xl shadow-lg border border-border animate-fade-in whitespace-nowrap">
              Fale conosco pelo WhatsApp!
              <button
                onClick={() => setShowTooltip(false)}
                className="ml-2 text-muted-foreground hover:text-foreground text-xs"
                aria-label="Fechar"
              >
                ✕
              </button>
              <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[8px] border-l-border" />
            </div>
          )}
          <a
            href="https://wa.me/5524998647969"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-16 h-16 rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300"
            aria-label="Contato via WhatsApp"
          >
            <img src={whatsappIcon} alt="WhatsApp" className="w-16 h-16 drop-shadow-md" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WhatsAppButton;
