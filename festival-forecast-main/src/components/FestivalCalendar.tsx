import { motion } from "framer-motion";
import { FESTIVALS } from "@/data/agriculturalData";
import { CalendarDays } from "lucide-react";

const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const FestivalCalendar = () => {
  const festivalMap = new Map(FESTIVALS.map(f => [f.month, f]));

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center gap-2 mb-5">
        <CalendarDays className="h-5 w-5 text-accent" />
        <h3 className="text-lg font-serif">Festival Calendar</h3>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
        {MONTH_LABELS.map((label, i) => {
          const fest = festivalMap.get(i + 1);
          return (
            <motion.div
              key={label}
              whileHover={{ scale: 1.05 }}
              className={`p-3 rounded-lg text-center cursor-default transition-all ${
                fest
                  ? "gradient-festival text-accent-foreground shadow-md"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              <div className="text-xs font-medium opacity-80">{label}</div>
              {fest ? (
                <>
                  <div className="text-sm font-bold mt-1 leading-tight">{fest.name}</div>
                  <div className="text-[10px] mt-0.5 opacity-80">{fest.tamilName}</div>
                </>
              ) : (
                <div className="text-xs mt-1 opacity-50">—</div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default FestivalCalendar;
