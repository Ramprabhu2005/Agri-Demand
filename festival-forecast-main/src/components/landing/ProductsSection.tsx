import { motion } from "framer-motion";
import { PRODUCTS } from "@/data/agriculturalData";

const ProductsSection = () => (
  <section id="products" className="py-24 bg-muted/50">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium text-accent uppercase tracking-wider">Crops</span>
        <h2 className="text-3xl sm:text-4xl font-serif mt-2">Products We Track</h2>
        <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Forecasting demand for the crops that matter most during Tamil festivals.</p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
        {PRODUCTS.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -8, scale: 1.05 }}
            className="bg-card rounded-2xl border border-border p-6 text-center hover:shadow-xl hover:border-primary/30 transition-all cursor-default"
          >
            <div className="text-5xl mb-3">{p.emoji}</div>
            <h3 className="font-serif text-base">{p.name}</h3>
            <p className="text-xs text-muted-foreground mt-1">per {p.unit}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProductsSection;
