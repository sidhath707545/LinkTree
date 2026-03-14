import { motion } from "framer-motion";
import { Instagram, Youtube, Twitter, Linkedin } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";

const socials = [
  { name: "Instagram", icon: Instagram, url: "https://www.instagram.com/aibeast.unofficial/", color: "from-pink-500 to-violet-500" },
  { name: "YouTube", icon: Youtube, url: "https://www.youtube.com/@AiBeast.unofficial", color: "from-red-500 to-rose-600" },
  { name: "Twitter / X", icon: Twitter, url: "#", color: "from-sky-400 to-blue-500" },
  { name: "LinkedIn", icon: Linkedin, url: "#", color: "from-blue-600 to-indigo-600" },
];

const SocialSection = () => {
  return (
    <SectionWrapper>
      <SectionTitle label="Connect" title="Follow AIBeast" description="Stay updated with the latest AI tools and news." />
      <div className="flex flex-wrap justify-center gap-5">
        {socials.map((s, i) => (
          <motion.a
            key={s.name}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            whileHover={{ scale: 1.1, y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="flex flex-col items-center gap-3 p-6 rounded-2xl glass-card glass-card-hover transition-all group"
          >
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center transition-shadow group-hover:glow-blue`}>
              <s.icon className="w-7 h-7 text-foreground" />
            </div>
            <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">{s.name}</span>
          </motion.a>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default SocialSection;
