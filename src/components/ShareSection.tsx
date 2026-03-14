import { motion } from "framer-motion";
import { Share2, Twitter, Linkedin, Link, MessageCircle } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { toast } from "sonner";

const url = "https://aibeast.app";

const shareLinks = [
  { name: "WhatsApp", icon: MessageCircle, href: `https://wa.me/?text=Check%20out%20AIBeast%20${url}`, color: "from-green-500 to-emerald-600" },
  { name: "Twitter", icon: Twitter, href: `https://twitter.com/intent/tweet?text=Check%20out%20AIBeast%20${url}`, color: "from-sky-400 to-blue-500" },
  { name: "LinkedIn", icon: Linkedin, href: `https://linkedin.com/sharing/share-offsite/?url=${url}`, color: "from-blue-600 to-indigo-600" },
];

const ShareSection = () => {
  const copyLink = () => {
    navigator.clipboard.writeText(url);
    toast.success("Link copied!");
  };

  return (
    <SectionWrapper>
      <div className="text-center">
        <Share2 className="w-6 h-6 text-primary mx-auto mb-3" />
        <h3 className="text-xl font-bold text-gradient">Share AIBeast</h3>
        <div className="flex justify-center gap-3 mt-6">
          {shareLinks.map((s) => (
            <motion.a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center transition-shadow hover:glow-blue`}
            >
              <s.icon className="w-5 h-5 text-foreground" />
            </motion.a>
          ))}
          <motion.button
            onClick={copyLink}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 rounded-xl glass-card flex items-center justify-center transition-shadow hover:glow-blue ring-1 ring-foreground/10"
          >
            <Link className="w-5 h-5 text-foreground" />
          </motion.button>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default ShareSection;
