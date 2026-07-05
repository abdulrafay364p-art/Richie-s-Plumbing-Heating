import { motion } from "framer-motion";
import WaterLines from "./WaterLines";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description?: string;
}

export default function PageHeader({ eyebrow, title, titleAccent, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-line/50 bg-ink-2">
      <WaterLines className="opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-copper-2"
        >
          <span className="h-px w-10 bg-copper" />
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
        >
          {title}{" "}
          {titleAccent && <span className="italic text-copper-2">{titleAccent}</span>}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slatex"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
