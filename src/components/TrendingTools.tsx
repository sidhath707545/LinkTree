import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";
import { tools } from "@/data/tools";

const TrendingTools = () => {
  const trending = tools.filter((t) => t.trending);

  return (
    <SectionWrapper>
      <SectionTitle
        label="Trending"
        title="Trending AI Tools"
        description="The most popular AI tools right now."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {trending.map((tool, i) => (
          <motion.a
            key={tool.name}
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06, ease: [0.23, 1, 0.32, 1] }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-4 p-4 rounded-2xl glass-card glass-card-hover transition-all neon-border"
          >
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${tool.gradient || "from-primary to-accent"} p-[1px] shrink-0`}>
              <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-background text-xl">
                {tool.icon}
              </div>
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-foreground truncate">{tool.name}</p>
              <p className="text-xs text-muted-foreground truncate">{tool.category}</p>
            </div>
            <TrendingUp className="w-4 h-4 text-primary ml-auto shrink-0" />
          </motion.a>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default TrendingTools;
