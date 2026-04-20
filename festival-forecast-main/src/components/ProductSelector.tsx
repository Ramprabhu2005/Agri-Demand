import { useState } from "react";
import { motion } from "framer-motion";
import { PRODUCTS } from "@/data/agriculturalData";

interface ProductSelectorProps {
  selected: string;
  onSelect: (id: string) => void;
}

const ProductSelector = ({ selected, onSelect }: ProductSelectorProps) => {
  return (
    <div className="flex flex-wrap gap-3">
      {PRODUCTS.map((product) => (
        <motion.button
          key={product.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelect(product.id)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
            selected === product.id
              ? "gradient-harvest text-primary-foreground shadow-lg"
              : "bg-card text-card-foreground border border-border hover:border-primary/40"
          }`}
        >
          <span className="text-lg">{product.emoji}</span>
          <span>{product.name}</span>
        </motion.button>
      ))}
    </div>
  );
};

export default ProductSelector;
