import { motion } from "framer-motion";
import { Recommendation } from "@/data/agriculturalData";
import { TrendingUp, TrendingDown, Minus, ArrowUpRight } from "lucide-react";

interface RecommendationCardProps {
  recommendation: Recommendation;
}

const RecommendationCard = ({ recommendation }: RecommendationCardProps) => {
  const { action, product, confidence, reason, predictedDemand, avgDemand } = recommendation;

  const config = {
    increase: {
      icon: TrendingUp,
      label: "Increase Production",
      className: "border-success/30 bg-success/5",
      badgeClass: "bg-success text-success-foreground",
    },
    decrease: {
      icon: TrendingDown,
      label: "Decrease Production",
      className: "border-destructive/30 bg-destructive/5",
      badgeClass: "bg-destructive text-destructive-foreground",
    },
    maintain: {
      icon: Minus,
      label: "Maintain Production",
      className: "border-secondary/30 bg-secondary/5",
      badgeClass: "bg-secondary text-secondary-foreground",
    },
  }[action];

  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl border-2 p-6 ${config.className}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${config.badgeClass}`}>
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-serif">{config.label}</h3>
            <p className="text-sm text-muted-foreground">for {product}</p>
          </div>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${config.badgeClass}`}>
          {confidence}% confidence
        </span>
      </div>
      <p className="text-sm text-muted-foreground mb-4">{reason}</p>
      <div className="flex gap-6 text-sm">
        <div>
          <span className="text-muted-foreground">Predicted:</span>{" "}
          <span className="font-semibold">{predictedDemand} tonnes</span>
        </div>
        <div>
          <span className="text-muted-foreground">Average:</span>{" "}
          <span className="font-semibold">{avgDemand} tonnes</span>
        </div>
      </div>
    </motion.div>
  );
};

export default RecommendationCard;
