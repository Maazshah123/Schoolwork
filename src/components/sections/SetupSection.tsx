import { motion } from "framer-motion";
import { useLang } from "@/context/LangContext";

const imgs = [
  "/images/magic-classroom.png",
  "/images/outdoor-play.png",
  "/images/story-corner.png",
  "/images/celebration.png",
];
const gradients = ["bg-gradient-bubblegum", "bg-gradient-fresh", "bg-gradient-sunset", "bg-gradient-rainbow"];

export const SetupSection = () => {
  const { tr } = useLang();
  return (
    <section id="setup" className="relative py-16 sm:py-20 md:py-24">
      <div className="container">
        <SectionHeader kicker="Setup" title={tr.setup.title} sub={tr.setup.sub} />
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {tr.setup.cards.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, rotate: i % 2 === 0 ? -1 : 1 }}
              className="glass-card overflow-hidden p-3"
            >
              <div className={`relative rounded-2xl overflow-hidden ${gradients[i]}`}>
                <img src={imgs[i]} alt={c.t} loading="lazy" width={1024} height={1024} className="aspect-square w-full object-cover mix-blend-multiply" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-foreground">{c.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const SectionHeader = ({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) => (
  <div className="max-w-2xl">
    <span className="pill bg-card border border-border text-foreground/80 shadow-soft text-[0.65rem] uppercase tracking-widest sm:text-xs">
      {kicker}
    </span>
    <h2 className="mt-3 break-words text-3xl font-bold leading-tight text-foreground sm:mt-4 sm:text-4xl md:text-5xl">
      {title}
    </h2>
    {sub && <p className="mt-2 text-base leading-relaxed text-muted-foreground sm:mt-3 sm:text-lg">{sub}</p>}
  </div>
);
