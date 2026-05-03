import { useState } from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { useLang } from "@/context/LangContext";
import type { Lang } from "@/i18n/translations";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const sections = [
  { id: "home", key: "home" },
  { id: "setup", key: "setup" },
  { id: "play", key: "play" },
  { id: "dashboard", key: "dashboard" },
  { id: "languages", key: "languages" },
] as const;

export const Navbar = () => {
  const { lang, setLang, tr } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 80, damping: 18 }}
      className="fixed top-0 left-0 right-0 z-50 pt-[max(0.75rem,env(safe-area-inset-top))] px-3 sm:px-4"
    >
      <div className="glass-card mx-auto flex w-full max-w-[min(100%,1728px)] items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-5 sm:py-3 md:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3 md:flex-none">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-sunset text-sm font-bold text-primary-foreground shadow-pop sm:h-12 sm:w-12 sm:text-lg">
            AMW
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate font-bold text-foreground sm:text-base">{tr.brand}</p>
            <p className="hidden truncate text-xs text-muted-foreground sm:block">{tr.tagline}</p>
          </div>
        </div>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollTo(s.id)}
              className="rounded-full px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-muted hover:text-foreground lg:px-4"
            >
              {tr.nav[s.key as keyof typeof tr.nav]}
            </button>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LangToggle current={lang} onChange={setLang} value="en" label="EN" gradient="bg-gradient-fresh" />
          <LangToggle current={lang} onChange={setLang} value="ar" label="AR" gradient="bg-gradient-bubblegum" />
          <button
            type="button"
            onClick={() => scrollTo("play")}
            className="hidden min-h-[44px] items-center rounded-full bg-gradient-sunset px-4 py-2 text-sm font-bold text-primary-foreground shadow-pop transition-transform hover:scale-[1.02] active:scale-95 sm:inline-flex md:px-5 md:py-2.5"
          >
            {tr.startDemo}
          </button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft md:hidden"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                aria-label="Menu"
              >
                <Menu className="h-5 w-5" aria-hidden />
              </button>
            </SheetTrigger>
            <SheetContent
              side={lang === "ar" ? "left" : "right"}
              id="mobile-nav"
              className="flex w-[min(100vw-1rem,20rem)] flex-col gap-2 overflow-y-auto pt-10"
            >
              <SheetHeader className="text-start">
                <SheetTitle className="text-start">{tr.brand}</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 pb-[env(safe-area-inset-bottom)]" aria-label="Mobile">
                {sections.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => scrollTo(s.id)}
                    className="min-h-12 w-full rounded-2xl px-4 py-3 text-start text-base font-semibold text-foreground transition-colors hover:bg-muted"
                  >
                    {tr.nav[s.key as keyof typeof tr.nav]}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => scrollTo("play")}
                  className="mt-2 min-h-12 w-full rounded-full bg-gradient-sunset px-4 py-3 text-center text-base font-bold text-primary-foreground shadow-pop"
                >
                  {tr.startDemo}
                </button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
};

const LangToggle = ({
  current,
  onChange,
  value,
  label,
  gradient,
}: {
  current: Lang;
  onChange: (l: Lang) => void;
  value: Lang;
  label: string;
  gradient: string;
}) => (
  <button
    type="button"
    onClick={() => onChange(value)}
    className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-bold text-primary-foreground transition-all ${gradient} ${current === value ? "ring-[3px] ring-sunny/70 sm:ring-4 sm:ring-sunny/60 sm:scale-105" : "opacity-85"}`}
    aria-label={`Switch to ${label}`}
    aria-pressed={current === value}
  >
    {label}
  </button>
);
