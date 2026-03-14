import { motion } from "framer-motion";

interface SectionTitleProps {
  label?: string;
  title: string;
  description?: string;
}

const SectionTitle = ({ label, title, description }: SectionTitleProps) => {
  return (
    <div className="text-center mb-12">
      {label && (
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="inline-block px-3 py-1 mb-4 text-xs font-mono tracking-widest uppercase text-primary bg-primary/10 rounded-full ring-1 ring-primary/20"
        >
          {label}
        </motion.span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gradient">{title}</h2>
      {description && (
        <p className="mt-4 text-muted-foreground max-w-lg mx-auto leading-relaxed">{description}</p>
      )}
    </div>
  );
};

export default SectionTitle;
