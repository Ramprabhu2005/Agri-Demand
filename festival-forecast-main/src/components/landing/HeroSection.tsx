import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, Sprout } from "lucide-react";
import heroImg from "@/assets/hero-farm.jpg";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden">
    {/* BG Image */}
    <div className="absolute inset-0">
      <img src={heroImg} alt="Tamil Nadu farmland" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
    </div>

    <div className="relative container mx-auto px-4 pt-20">
      <div className="max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-6 backdrop-blur-sm border border-secondary/30">
            <Sprout className="h-4 w-4" /> AI-Powered Forecasting
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-primary-foreground leading-tight mb-6">
            Festival-Based<br />
            <span className="text-secondary">Agricultural</span><br />
            Demand Forecasting
          </h1>
          <p className="text-lg text-primary-foreground/70 mb-8 max-w-lg">
            Empowering Tamil Nadu farmers with data-driven insights. Predict demand during Pongal, Deepavali, and more — grow smarter, earn better.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/signup">
              <Button variant="hero" size="lg" className="text-base">
                Start Forecasting <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="heroOutline" size="lg" className="text-base">
                <BarChart3 className="mr-1 h-4 w-4" /> View Dashboard
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Floating stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="flex flex-wrap gap-6 mt-16"
        >
          {[
            { value: "6+", label: "Key Crops" },
            { value: "32", label: "Districts" },
            { value: "95%", label: "Accuracy" },
            { value: "6", label: "Major Festivals" },
          ].map((s) => (
            <div key={s.label} className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-xl px-5 py-3">
              <div className="text-2xl font-serif text-secondary">{s.value}</div>
              <div className="text-xs text-primary-foreground/60">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default HeroSection;
