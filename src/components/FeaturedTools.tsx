import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";
import ToolCard from "./ToolCard";
import { tools } from "@/data/tools";

const FeaturedTools = () => {
  const featured = tools.filter((t) => t.featured);

  return (
    <SectionWrapper id="tools">
      <SectionTitle
        label="Featured"
        title="Top AI Tools"
        description="Hand-picked tools powering the next wave of creativity and productivity."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {featured.map((tool, i) => (
          <motion.div
            key={tool.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.23, 1, 0.32, 1] }}
          >
            <ToolCard {...tool} />
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default FeaturedTools;
