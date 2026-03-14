import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";
import { resources } from "@/data/tools";

const ResourcesSection = () => {
  return (
    <SectionWrapper>
      <SectionTitle
        label="Resources"
        title="AI Resources"
        description="Free guides and resources to accelerate your AI journey."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {resources.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            className="p-6 rounded-2xl glass-card glass-card-hover transition-all neon-border cursor-pointer"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${r.color} flex items-center justify-center text-2xl mb-4`}>
              {r.icon}
            </div>
            <h3 className="text-lg font-semibold text-foreground">{r.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{r.description}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default ResourcesSection;
