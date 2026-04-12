import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";

const pharmacies = [
  { name: "Farmácia São João", city: "Volta Redonda, RJ", phone: "(24) 3342-0000", hours: "8h às 22h" },
  { name: "Drogaria Popular", city: "Barra Mansa, RJ", phone: "(24) 3323-0000", hours: "7h às 21h" },
  { name: "Farmácia Vitória", city: "Resende, RJ", phone: "(24) 3355-0000", hours: "8h às 20h" },
  { name: "Drogaria Saúde & Vida", city: "Pinheiral, RJ", phone: "(24) 3356-0000", hours: "8h às 19h" },
  { name: "Farmácia Central", city: "Valença, RJ", phone: "(24) 2453-0000", hours: "7h30 às 20h" },
  { name: "Drogaria Bem Estar", city: "Três Rios, RJ", phone: "(24) 2252-0000", hours: "8h às 21h" },
];

const Farmacias = () => {
  return (
    <>
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Farmácias parceiras</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Encontre o Shampoo Piocepse nas melhores farmácias da sua região. Nossa presença cresce a cada dia!
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pharmacies.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow"
              >
                <h3 className="font-semibold text-foreground mb-3 text-lg">{p.name}</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary shrink-0" /> {p.city}
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary shrink-0" /> {p.phone}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary shrink-0" /> {p.hours}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto mt-16 text-center bg-card rounded-xl border border-border p-8">
            <h3 className="font-semibold text-foreground mb-3">Sua farmácia quer ser parceira?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Entre em contato conosco para saber como incluir o Shampoo Piocepse no catálogo da sua farmácia.
            </p>
            <a
              href="mailto:contato@piocepse.com.br"
              className="text-sm font-semibold text-primary hover:underline"
            >
              contato@piocepse.com.br
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Farmacias;
