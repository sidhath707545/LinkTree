import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";
import ToolCard from "./ToolCard";
import { tools, categories } from "@/data/tools";

const CategoryTools = () => {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? tools : tools.filter((t) => t.category === active);

  return (
    <SectionWrapper id="categories">
      <SectionTitle
        label="Categories"
        title="Browse by Category"
        description="Find the perfect AI tool for your specific needs."
      />

      {/* Category pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((cat) => (
          <motion.button
            key={cat}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActive(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              active === cat
                ? "bg-primary text-primary-foreground glow-blue"
                : "glass-card text-muted-foreground hover:text-foreground"
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((tool) => (
            <motion.div
              key={tool.name}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            >
              <ToolCard {...tool} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </SectionWrapper>
  );
};

export default CategoryTools;
