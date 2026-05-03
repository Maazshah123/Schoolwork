import { motion } from "framer-motion";
import { useLang } from "@/context/LangContext";
import { SectionHeader } from "./SetupSection";

export const LanguagesSection = () => {
  const { tr } = useLang();
  return (
    <section id="languages" className="relative py-16 sm:py-20 md:py-24">
      <div className="container">
        <SectionHeader kicker={tr.languages.kicker} title={tr.languages.title} />
        <div className="mt-8 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2">
          <Card title={tr.languages.ui} items={tr.languages.uiList} grad="bg-gradient-fresh" />
          <Card title={tr.languages.dialects} items={tr.languages.dialectList} grad="bg-gradient-bubblegum" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card mt-6 flex flex-col gap-4 p-4 sm:mt-8 sm:flex-row sm:items-center sm:p-6"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-sunset text-lg text-primary-foreground shadow-pop sm:h-12 sm:w-12 sm:text-xl">
            ⚡
          </span>
          <p className="min-w-0 text-base font-semibold leading-snug text-foreground sm:text-lg">{tr.languages.backend}</p>
        </motion.div>
      </div>
    </section>
  );
};

const Card = ({ title, items, grad }: { title: string; items: string[]; grad: string }) => (
  <div className="glass-card p-4 sm:p-6">
    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground sm:text-sm">{title}</p>
    <div className="mt-3 flex flex-wrap gap-2 sm:mt-4 sm:gap-3">
      {items.map((it) => (
        <span key={it} className={`pill ${grad} text-primary-foreground shadow-pop text-base`}>{it}</span>
      ))}
    </div>
  </div>
);
