import { motion } from "framer-motion";
import { useLang } from "@/context/LangContext";
import { SectionHeader } from "./SetupSection";

const stats = (tr: ReturnType<typeof useLang>["tr"]) => [
  { label: tr.dashboard.reading, value: "0%", grad: "bg-gradient-fresh" },
  { label: tr.dashboard.writing, value: "38%", grad: "bg-gradient-sunset" },
  { label: tr.dashboard.mastery, value: "19%", grad: "bg-gradient-bubblegum" },
  { label: tr.dashboard.streak, value: "0", grad: "bg-gradient-rainbow" },
];

export const DashboardSection = () => {
  const { tr } = useLang();
  return (
    <section id="dashboard" className="relative py-16 sm:py-20 md:py-24">
      <div className="container">
        <SectionHeader kicker={tr.dashboard.kicker} title={tr.dashboard.title} sub={tr.dashboard.sub} />

        <div className="mt-8 grid gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {stats(tr).map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-card p-4 sm:p-5"
                >
                  <p className="text-[0.65rem] font-semibold leading-snug text-muted-foreground sm:text-xs">{s.label}</p>
                  <p
                    className={`mt-1 break-all text-2xl font-bold bg-clip-text text-transparent sm:mt-2 sm:text-3xl ${s.grad}`}
                    style={{ WebkitBackgroundClip: "text" }}
                  >
                    {s.value}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="glass-card p-4 sm:p-6">
              <p className="font-semibold text-foreground">{tr.dashboard.recognition}</p>
              <ProgressBar label={tr.dashboard.tracing} value={72} />
              <ProgressBar label={tr.dashboard.readiness} value={55} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard title={tr.dashboard.latest} text={tr.dashboard.latestText} />
              <InfoCard title={tr.dashboard.currentChild} text={tr.dashboard.currentChildText} />
            </div>
          </div>

          <div className="space-y-6">
            <BigCard label={tr.dashboard.lastPlayed}>
              <span className="text-5xl font-bold text-gradient-sunset sm:text-7xl">ج</span>
            </BigCard>
            <BigCard label={tr.dashboard.sessionMode}>
              <span className="break-words text-xl font-bold text-foreground sm:text-3xl">Reading Island</span>
            </BigCard>
            <BigCard label={tr.dashboard.sessionCount}>
              <span className="text-4xl font-bold text-foreground sm:text-5xl">3</span>
            </BigCard>
            <BigCard label={tr.dashboard.action}>
              <span className="text-lg font-bold leading-snug text-gradient-sunset sm:text-2xl">{tr.dashboard.actionText}</span>
            </BigCard>
            <div className="glass-card p-4 sm:p-6">
              <p className="font-semibold text-foreground">{tr.dashboard.why}</p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                {tr.dashboard.whyList.map((w) => (
                  <li key={w} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-gradient-sunset" />{w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProgressBar = ({ label, value }: { label: string; value: number }) => (
  <div className="mt-4">
    <p className="text-sm text-muted-foreground">{label}</p>
    <div className="mt-2 h-3 rounded-full bg-muted overflow-hidden">
      <motion.div className="h-full bg-gradient-sunset" initial={{ width: 0 }} whileInView={{ width: `${value}%` }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
    </div>
  </div>
);

const InfoCard = ({ title, text }: { title: string; text: string }) => (
  <div className="glass-card p-4 sm:p-5">
    <p className="font-semibold text-foreground">{title}</p>
    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
  </div>
);

const BigCard = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="glass-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-6">
    <p className="shrink-0 text-sm font-semibold text-muted-foreground">{label}</p>
    <div className="min-w-0 self-start sm:self-auto sm:text-end">{children}</div>
  </div>
);
