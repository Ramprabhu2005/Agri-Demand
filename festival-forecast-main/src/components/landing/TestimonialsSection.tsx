import { motion } from "framer-motion";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Murugan K.",
    role: "Rice Farmer, Thanjavur",
    quote: "AgriCast helped me plan my Pongal harvest perfectly. I increased production by 30% and sold everything at premium prices.",
    rating: 5,
  },
  {
    name: "Lakshmi S.",
    role: "Flower Cultivator, Madurai",
    quote: "The festival alerts are invaluable. I now know exactly when to ramp up jasmine and marigold production.",
    rating: 5,
  },
  {
    name: "Rajan P.",
    role: "Coconut Farmer, Coimbatore",
    quote: "District-wise analysis gave me insights no other tool could. My revenue has grown 40% since using AgriCast.",
    rating: 5,
  },
];

const TestimonialsSection = () => (
  <section className="py-24 bg-muted/50">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium text-accent uppercase tracking-wider">Testimonials</span>
        <h2 className="text-3xl sm:text-4xl font-serif mt-2">Trusted by Farmers</h2>
      </motion.div>

      <div className="grid sm:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg transition-all"
          >
            <div className="flex gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} className="h-4 w-4 fill-secondary text-secondary" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mb-6 italic">"{t.quote}"</p>
            <div>
              <div className="font-medium text-sm">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
