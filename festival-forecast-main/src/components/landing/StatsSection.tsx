import { motion } from "framer-motion";
import { useRef } from "react";

const STATS = [
  { value: "10,000+", label: "Farmers Empowered" },
  { value: "32", label: "Districts Covered" },
  { value: "95%", label: "Forecast Accuracy" },
  { value: "6", label: "Major Festivals" },
  { value: "50K+", label: "Reports Generated" },
  { value: "24/7", label: "Real-Time Alerts" },
];

const StatsSection = () => (
  <section className="py-24 gradient-harvest">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl sm:text-4xl font-serif text-primary-foreground">Impact Across Tamil Nadu</h2>
        <p className="text-primary-foreground/70 mt-3 max-w-lg mx-auto">Transforming agricultural planning with data-driven insights.</p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <div className="text-3xl sm:text-4xl font-serif text-primary-foreground">{s.value}</div>
            <div className="text-sm text-primary-foreground/60 mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default StatsSection;
