import { motion } from "framer-motion";
import { Upload, BarChart3, TrendingUp, FileDown } from "lucide-react";

const STEPS = [
  { icon: Upload, step: "01", title: "Upload Data", desc: "Upload historical monthly demand data via CSV or enter manually." },
  { icon: BarChart3, step: "02", title: "Analyze Trends", desc: "Our ML model processes festival patterns, weather, and market data." },
  { icon: TrendingUp, step: "03", title: "Get Predictions", desc: "Receive demand forecasts with confidence scores and recommendations." },
  { icon: FileDown, step: "04", title: "Take Action", desc: "Download reports and adjust production based on AI insights." },
];

const HowItWorksSection = () => (
  <section id="how-it-works" className="py-24">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium text-accent uppercase tracking-wider">Process</span>
        <h2 className="text-3xl sm:text-4xl font-serif mt-2">How It Works</h2>
        <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Four simple steps to smarter agricultural planning.</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {STEPS.map((s, i) => (
          <motion.div
            key={s.step}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="text-center relative"
          >
            <div className="text-5xl font-serif text-border mb-4">{s.step}</div>
            <div className="h-14 w-14 rounded-2xl gradient-harvest flex items-center justify-center mx-auto mb-4">
              <s.icon className="h-6 w-6 text-primary-foreground" />
            </div>
            <h3 className="font-serif text-lg mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.desc}</p>
            {i < STEPS.length - 1 && (
              <div className="hidden lg:block absolute top-16 -right-4 w-8 text-border text-2xl">→</div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
