import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const SubscribeSection = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <SectionWrapper>
      <div className="relative max-w-xl mx-auto text-center p-8 md:p-12 rounded-3xl glass-card overflow-hidden">
        {/* Glow */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-primary/10 blur-[100px]" />

        <div className="relative z-10">
          <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center ring-1 ring-primary/20">
            <Mail className="w-7 h-7 text-primary" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-gradient">Get the Best AI Tools Weekly</h2>
          <p className="mt-3 text-muted-foreground text-sm">Join thousands of AI enthusiasts. No spam, ever.</p>

          {submitted ? (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 text-primary font-semibold"
            >
              🎉 You're in! Check your inbox.
            </motion.p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-5 py-3.5 rounded-xl bg-background/50 ring-1 ring-foreground/10 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-primary/50 transition-all"
              />
              <motion.button
                type="submit"
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-primary to-accent text-primary-foreground flex items-center justify-center gap-2 glow-blue hover:shadow-lg hover:shadow-primary/20 transition-all"
              >
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </form>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default SubscribeSection;
