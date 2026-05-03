import { motion } from "framer-motion";
import { useLang } from "@/context/LangContext";

const classroomImage = "/images/magic-classroom.png";

/** One marquee cycle must be wider than the viewport so the duplicated strip never shows the same chip twice on screen. */
const MARQUEE_SEGMENT_COPIES = 6;

export const HomeSection = () => {
  const { tr } = useLang();
  const chips = tr.home.chips;
  const segment = Array.from({ length: MARQUEE_SEGMENT_COPIES }, () => chips).flat();
  const loop = [...segment, ...segment];

  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-[max(7.5rem,calc(env(safe-area-inset-top)+5.75rem))] sm:pb-20 md:pb-28 md:pt-[max(9rem,calc(env(safe-area-inset-top)+6.5rem))]">
      {/* floating blobs */}
      <div className="pointer-events-none absolute -top-10 -left-10 h-72 w-72 rounded-full bg-sky/40 blur-3xl" />
      <div className="pointer-events-none absolute top-40 right-0 h-80 w-80 rounded-full bg-berry/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-sunny/30 blur-3xl" />

      <div className="container relative grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        <div className="min-w-0 lg:max-w-none xl:pr-4">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="pill bg-card border border-border text-foreground/80 shadow-soft uppercase tracking-wide"
          >
            ✨ {tr.home.pill}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="mt-4 text-[clamp(1.75rem,8vw,3.5rem)] font-bold leading-[1.08] text-foreground sm:mt-6 sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="block">{tr.home.title1}</span>
            <span className="block text-foreground/90">{tr.home.title2}</span>
            <span className="block text-gradient-sunset">{tr.home.title3}</span>
            <span className="block text-gradient-sunset">{tr.home.title4}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:max-w-2xl sm:text-lg lg:max-w-none xl:text-xl"
          >
            {tr.home.desc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap"
          >
            <a
              href="#play"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-sunset px-6 py-3 text-center text-base font-bold text-primary-foreground shadow-pop transition-transform hover:scale-[1.02] active:scale-[0.98] sm:min-h-0 sm:px-7 sm:py-3.5"
            >
              ▶ {tr.home.ctaPrimary}
            </a>
            <a
              href="#languages"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-border bg-card px-6 py-3 text-center text-base font-bold text-foreground shadow-soft transition-transform hover:scale-[1.02] active:scale-[0.98] sm:min-h-0 sm:px-7 sm:py-3.5"
            >
              {tr.home.ctaSecondary}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 60 }}
          className="relative mx-auto w-full max-w-lg lg:max-w-xl xl:max-w-2xl 2xl:max-w-none 2xl:justify-self-end"
        >
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-rainbow opacity-30 blur-2xl sm:-inset-6 sm:rounded-[2.5rem]" />
          <div className="glass-card relative overflow-hidden rounded-3xl p-2 sm:rounded-[2.5rem] sm:p-3">
            <span className="absolute left-3 top-3 z-10 max-w-[55%] truncate pill bg-gradient-bubblegum px-3 py-1.5 text-xs text-primary-foreground shadow-pop sm:left-6 sm:top-6 sm:max-w-none sm:px-5 sm:py-2 sm:text-sm">
              Magic Classroom
            </span>
            <span className="absolute right-3 top-3 z-10 pill bg-card px-3 py-1.5 text-xs text-foreground shadow-soft sm:right-6 sm:top-6 sm:px-5 sm:py-2 sm:text-sm">
              MSA
            </span>
            <img
              src={classroomImage}
              alt="Magic classroom"
              width={512}
              height={512}
              className="h-auto w-full rounded-2xl sm:rounded-[2rem]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="floating absolute -bottom-2 -right-2 grid h-16 w-16 place-items-center rounded-full bg-gradient-sunset text-2xl text-primary-foreground shadow-pop sm:-bottom-4 sm:-right-4 sm:h-24 sm:w-24 sm:text-4xl">
              ج
            </div>
          </div>
        </motion.div>
      </div>

      {/* rotating marquee chips — long segment avoids seeing duplicate labels from the mirrored strip on wide screens */}
      <div className="relative mt-10 w-full overflow-hidden py-3 sm:mt-16 sm:py-4">
        <div className="flex w-max gap-5 marquee-track md:gap-7 lg:gap-8">
          {loop.map((c, i) => (
            <span
              key={`${i}-${c}`}
              className="pill shrink-0 border border-border bg-card px-4 py-2 text-sm shadow-soft text-foreground sm:px-5 sm:text-base md:px-6"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-sunset" aria-hidden />
              <span className="whitespace-nowrap">{c}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
