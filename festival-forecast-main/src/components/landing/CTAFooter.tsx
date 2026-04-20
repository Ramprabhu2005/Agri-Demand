import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sprout } from "lucide-react";

const CTAFooter = () => (
  <>
    {/* CTA */}
    <section className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="gradient-harvest rounded-3xl p-12 sm:p-16 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-serif text-primary-foreground mb-4">
            Ready to Forecast Smarter?
          </h2>
          <p className="text-primary-foreground/70 max-w-lg mx-auto mb-8">
            Join thousands of Tamil Nadu farmers using AI to predict demand and maximize profits during festival seasons.
          </p>
          <Link to="/signup">
            <Button variant="heroOutline" size="lg" className="text-base">
              Create Free Account <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>

    {/* Footer */}
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Sprout className="h-5 w-5 text-primary" />
            <span className="font-serif text-foreground">AgriCast Tamil Nadu</span>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#products" className="hover:text-foreground transition-colors">Products</a>
            <a href="#festivals" className="hover:text-foreground transition-colors">Festivals</a>
            <Link to="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
          </div>
          <p className="text-xs text-muted-foreground">© 2026 AgriCast. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </>
);

export default CTAFooter;
