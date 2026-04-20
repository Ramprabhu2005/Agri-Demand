import { motion } from "framer-motion";
import { FESTIVALS, PRODUCTS } from "@/data/agriculturalData";
import { Bell } from "lucide-react";

const FestivalAlerts = () => {
  const currentMonth = new Date().getMonth() + 1;
  const upcoming = FESTIVALS
    .filter(f => f.month >= currentMonth)
    .slice(0, 3);

  if (upcoming.length === 0) return null;

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center gap-2 mb-4">
        <Bell className="h-5 w-5 text-accent animate-pulse-soft" />
        <h3 className="text-lg font-serif">Upcoming Festival Alerts</h3>
      </div>
      <div className="space-y-3">
        {upcoming.map((fest) => (
          <motion.div
            key={fest.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-start gap-3 p-3 bg-muted rounded-lg"
          >
            <div className="gradient-festival text-accent-foreground text-xs font-bold px-2 py-1 rounded">
              {["", "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"][fest.month]}
            </div>
            <div>
              <div className="font-medium text-sm">{fest.name} <span className="text-muted-foreground">({fest.tamilName})</span></div>
              <div className="text-xs text-muted-foreground mt-1">
                High demand: {fest.keyProducts.map(id => PRODUCTS.find(p => p.id === id)?.emoji).join(" ")}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FestivalAlerts;
