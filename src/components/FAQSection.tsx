import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Para quais tipos de cabelo o Piocepse é indicado?",
    answer: "O Shampoo Piocepse é formulado para todos os tipos de cabelo: lisos, cacheados, crespos e ondulados. Sua fórmula versátil se adapta às necessidades de cada tipo capilar.",
  },
  {
    question: "O que é Extrato de Neem e quais seus benefícios?",
    answer: "O Neem é uma planta conhecida por suas propriedades de limpeza profunda e proteção. Ele ajuda a remover resíduos, combater a oleosidade excessiva e manter o couro cabeludo saudável.",
  },
  {
    question: "Com que frequência posso usar o Piocepse?",
    answer: "O Piocepse pode ser usado diariamente. Sua fórmula suave e equilibrada não resseca os fios, mesmo com o uso frequente.",
  },
  {
    question: "O produto é testado em animais?",
    answer: "Não! O Piocepse é cruelty-free. Não realizamos testes em animais em nenhuma etapa do desenvolvimento do produto.",
  },
  {
    question: "Qual o prazo de entrega?",
    answer: "O prazo de entrega varia de acordo com a sua região. Após finalizar a compra, você pode calcular o frete e ver o prazo estimado. Geralmente, as entregas ocorrem entre 3 a 12 dias úteis.",
  },
  {
    question: "Posso parcelar minha compra?",
    answer: "Sim! Aceitamos pagamento em até 3x sem juros no cartão de crédito, além de Pix e boleto bancário.",
  },
  {
    question: "Qual a política de devolução?",
    answer: "Se por qualquer motivo você não ficar satisfeito, pode solicitar a devolução em até 7 dias após o recebimento do produto, conforme o Código de Defesa do Consumidor.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <HelpCircle className="w-7 h-7 text-primary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-foreground">
            Perguntas Frequentes
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Tire suas dúvidas antes de comprar
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-card border border-border rounded-2xl px-6 data-[state=open]:border-primary/30 data-[state=open]:shadow-lg transition-all duration-300"
              >
                <AccordionTrigger className="text-left font-bold text-foreground hover:no-underline py-5 text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
