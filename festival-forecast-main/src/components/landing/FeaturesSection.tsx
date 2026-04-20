import { motion } from "framer-motion";
import { BarChart3, Brain, CalendarDays, CloudRain, Download, MapPin, Bell, LineChart } from "lucide-react";

const FEATURES = [
  { icon: Brain, title: "ML Demand Prediction", desc: "Random Forest models analyze festival patterns, rainfall, and historical data." },
  { icon: CalendarDays, title: "Festival Calendar", desc: "Track Pongal, Deepavali, Tamil New Year and all major Tamil festivals." },
  { icon: BarChart3, title: "Interactive Charts", desc: "Bar charts, line graphs, and trend analysis for every crop." },
  { icon: MapPin, title: "District Analysis", desc: "Granular forecasts across all 32 districts of Tamil Nadu." },
  { icon: Bell, title: "Festival Alerts", desc: "Get notified before festivals to prepare production." },
  { icon: Download, title: "PDF Reports", desc: "Download detailed forecast reports for offline use." },
  { icon: CloudRain, title: "Weather Integration", desc: "Rainfall data factored into demand predictions." },
  { icon: LineChart, title: "Price Tracking", desc: "Monitor market prices alongside demand trends." },
];

const FeaturesSection = () => (
  <section id="features" className="py-24 bg-muted/50">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-sm font-medium text-accent uppercase tracking-wider">Features</span>
        <h2 className="text-3xl sm:text-4xl font-serif mt-2">Everything You Need to Forecast</h2>
        <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Powerful tools designed specifically for Tamil Nadu's agricultural ecosystem.</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="bg-card rounded-xl border border-border p-6 hover:shadow-lg hover:border-primary/30 transition-all group"
          >
            <div className="h-10 w-10 rounded-lg gradient-harvest flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <f.icon className="h-5 w-5 text-primary-foreground" />
            </div>
            <h3 className="font-serif text-lg mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
