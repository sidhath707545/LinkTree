import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface ToolCardProps {
  name: string;
  description: string;
  category: string;
  icon: string;
  url: string;
  gradient?: string;
}

const ToolCard = ({ name, description, category, icon, url, gradient = "from-primary to-accent" }: ToolCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="group relative rounded-2xl glass-card glass-card-hover p-5 transition-all duration-300 neon-border"
    >
      <div className="flex items-start justify-between">
        <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${gradient} p-[1px]`}>
          <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-background text-2xl">
            {icon}
          </div>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
          {category}
        </span>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-foreground">{name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">{description}</p>
      <motion.a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        whileTap={{ scale: 0.95 }}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-foreground/5 py-3 text-sm font-semibold text-foreground ring-1 ring-foreground/10 transition-all hover:bg-foreground/10 hover:ring-foreground/20"
      >
        Visit Tool
        <ExternalLink className="w-3.5 h-3.5" />
      </motion.a>
    </motion.div>
  );
};

export default ToolCard;
