import { motion } from "framer-motion";
import { FESTIVALS } from "@/data/agriculturalData";

const FestivalsSection = () => (
  <section id="festivals" className="py-24">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium text-accent uppercase tracking-wider">Festivals</span>
        <h2 className="text-3xl sm:text-4xl font-serif mt-2">Tamil Festival Seasons</h2>
        <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Understanding seasonal demand spikes during Tamil Nadu's major cultural celebrations.</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {FESTIVALS.map((f, i) => (
          <motion.div
            key={f.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all"
          >
            <div className="gradient-festival p-6">
              <div className="text-accent-foreground/60 text-sm font-medium">
                {["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][f.month]}
              </div>
              <h3 className="font-serif text-2xl text-accent-foreground mt-1">{f.name}</h3>
              <div className="text-accent-foreground/70 text-sm mt-0.5">{f.tamilName}</div>
            </div>
            <div className="p-6 bg-card">
              <p className="text-sm text-muted-foreground mb-3">{f.description}</p>
              <div className="flex flex-wrap gap-2">
                {f.keyProducts.map((pid) => (
                  <span key={pid} className="text-xs bg-muted px-2 py-1 rounded-full capitalize font-medium">{pid}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FestivalsSection;
