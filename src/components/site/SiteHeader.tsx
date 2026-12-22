import { Link } from "@tanstack/react-router";
import { Menu, UserPlus, LogIn } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { LanguageSelector } from "@/components/site/LanguageSelector";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useLanguage } from "@/context/LanguageContext";

export function SiteHeader({ transparent = false }: { transparent?: boolean }) {
  const [open, setOpen] = useState(false);
  const [isTopBarHidden, setIsTopBarHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY.current;

      // Keep the header accessible near the top and avoid flickering on tiny scroll movements.
      if (currentScrollY < 80) {
        setIsTopBarHidden(false);
      } else if (Math.abs(scrollDelta) > 10) {
        setIsTopBarHidden(scrollDelta > 0);
      }

      setIsScrolled(currentScrollY > 20);
      lastScrollY.current = currentScrollY;
    };

    lastScrollY.current = window.scrollY;
    setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (open) {
      setIsTopBarHidden(false);
    }
  }, [open]);

  const mainNav = [
    { to: "/how-it-works", label: t.nav.howItWorks },
    { to: "/robots", label: t.nav.robots },
    { to: "/performance", label: t.nav.performance },
    { to: "/recouvrement", label: t.nav.recovery },
  ] as const;

  return (
    <header
      className={`z-50 w-full backdrop-blur-2xl transition-all duration-300 ${
        transparent ? "fixed inset-x-0 top-0" : "sticky top-0"
      } ${
        transparent && !isScrolled
          ? "bg-[#0b0d10]/70 border-b border-white/[0.07]"
          : "bg-[#0b0d10]/94 border-b border-[#10B981]/20 shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
      }`}
    >
      {/* Top Utility Header */}
      <div
        className={`relative z-50 border-white/[0.06] bg-black/25 text-xs text-slate-400 transition-[max-height,opacity,border-width] duration-300 ease-out ${
          isTopBarHidden
            ? "max-h-0 overflow-hidden border-b-0 opacity-0 pointer-events-none"
            : "max-h-12 overflow-visible border-b opacity-100"
        }`}
      >
        <div className="mx-auto flex h-9 sm:h-10 max-w-7xl items-center justify-between px-4 sm:px-6 md:px-8">
          <div className="flex items-center gap-3 sm:gap-4 font-semibold tracking-[0.12em] uppercase overflow-x-auto no-scrollbar">
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-1.5 cursor-pointer text-[10px] sm:text-[11px] font-bold text-[#10B981] transition-opacity hover:opacity-85 shrink-0"
            >
              <span className="size-1.5 rounded-full bg-[#10B981]" />
              <span>{t.nav.automation}</span>
            </Link>
            <span className="h-3 w-px bg-white/10 shrink-0" aria-hidden="true" />
            <Link
              to="/about"
              className="text-[10px] sm:text-[11px] text-slate-400 transition-colors hover:text-white shrink-0"
            >
              {t.nav.partners}
            </Link>
            <span className="h-3 w-px bg-white/10 shrink-0" aria-hidden="true" />
            <Link
              to="/blog"
              className="text-[10px] sm:text-[11px] text-slate-400 transition-colors hover:text-white shrink-0"
            >
              {t.nav.blog}
            </Link>
          </div>

          <div className="hidden items-center gap-3.5 text-[11px] font-semibold tracking-[0.08em] uppercase lg:flex">
            <Link to="/contact" className="text-slate-400 transition-colors hover:text-white">
              {t.nav.support247}
            </Link>
            <span className="h-3 w-px bg-white/10" aria-hidden="true" />

            {/* Refined Segmented Language Switch */}
            <LanguageSelector variant="segmented" />
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="mx-auto flex h-[72px] sm:h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 md:px-8">
        <Link to="/" className="group flex flex-col justify-center py-1 leading-none shrink-0">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <span className="font-mono text-xl font-black tracking-[0.2em] text-white uppercase transition-colors duration-300 group-hover:text-[#10B981] sm:text-2xl md:text-[26px]">
              NEXIUM
            </span>
            <span className="h-3.5 sm:h-4 w-px bg-gradient-to-b from-[#10B981] to-[#10B981]/20" />
            <span className="text-[10px] sm:text-xs font-extrabold tracking-[0.26em] text-[#10B981] uppercase">
              MARKETS
            </span>
          </div>
          <span className="mt-1 font-sans text-[8px] sm:text-[9px] font-bold tracking-[0.28em] text-slate-400 uppercase transition-colors group-hover:text-slate-200">
            {t.nav.brandSub}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{
                className:
                  "text-[#10B981] after:scale-x-100 after:opacity-100",
              }}
              className="relative py-1 text-sm xl:text-[15px] font-semibold tracking-wide text-slate-200/90 transition-colors hover:text-[#10B981] whitespace-nowrap after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-[#10B981] after:scale-x-0 after:opacity-0 after:transition-all after:duration-200 hover:after:scale-x-100 hover:after:opacity-70"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          {/* Quick switcher in sticky bar when scrolled */}
          {isTopBarHidden && (
            <div className="animate-in fade-in zoom-in-95 duration-200">
              <LanguageSelector variant="compact" showIcon={false} />
            </div>
          )}

          {/* Bouton Connexion avec libellé explicite */}
          <Link
            to="/login"
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4.5 text-xs font-bold tracking-wide text-slate-200 transition-all duration-200 hover:border-[#10B981]/50 hover:bg-[#10B981]/10 hover:text-[#10B981] cursor-pointer whitespace-nowrap"
          >
            <LogIn className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            <span>{t.nav.login}</span>
          </Link>

          {/* CTA Inscription avec libellé explicite */}
          <Link
            to="/register"
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#10B981] to-[#059669] px-5 text-xs font-black tracking-wide text-[#031A12] shadow-[0_4px_18px_rgba(16,185,129,0.28)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_6px_24px_rgba(16,185,129,0.44)] cursor-pointer whitespace-nowrap"
          >
            <UserPlus className="size-3.5 transition-transform duration-200 group-hover:scale-105" />
            <span>{t.nav.openAccount}</span>
          </Link>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden">
          {/* Quick Register Icon Mobile (hidden on very small mobile to prevent crowding) */}
          <Link
            to="/register"
            aria-label={t.nav.openAccount}
            title={t.nav.openAccount}
            className="hidden sm:flex size-9 items-center justify-center rounded-full bg-[#10B981] text-black shadow-sm"
          >
            <UserPlus className="size-4" />
          </Link>

          {/* Quick Login Icon Mobile */}
          <Link
            to="/login"
            aria-label={t.nav.login}
            title={t.nav.login}
            className="flex size-9 items-center justify-center rounded-full border border-[#10B981]/30 bg-slate-900/90 text-gray-200 hover:text-[#10B981]"
          >
            <LogIn className="size-4" />
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Open menu"
                className="size-9 sm:size-10 border-gray-700 bg-slate-900/80 text-white hover:border-[#10B981] hover:text-[#10B981]"
              >
                <Menu className="size-5 sm:size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[85vw] max-w-xs sm:w-80 border-l border-[#10B981]/20 bg-[#070b12] text-white overflow-y-auto"
            >
              <div className="mt-8 flex flex-col gap-4">
                {/* Mobile Language Switcher Card */}
                <div className="flex items-center justify-between bg-slate-900/90 p-3 rounded-2xl border border-slate-800/80 mb-2 shadow-lg">
                  <span className="text-xs font-bold text-slate-300">{t.nav.langSwitch}</span>
                  <LanguageSelector variant="segmented" />
                </div>

                {mainNav.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-4 py-3 text-lg font-semibold text-gray-100 hover:bg-[#10B981]/10 hover:text-[#10B981]"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="mt-6 flex flex-col gap-3">
                  <Button
                    asChild
                    className="neon-btn rounded-full py-3 text-xs font-extrabold uppercase"
                  >
                    <Link to="/register" onClick={() => setOpen(false)} className="flex items-center justify-center gap-2">
                      <UserPlus className="size-4" />
                      <span>{t.nav.openAccount}</span>
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-gray-500 bg-transparent py-3 text-xs font-extrabold text-white hover:text-[#10B981]"
                  >
                    <Link to="/login" onClick={() => setOpen(false)} className="flex items-center justify-center gap-2">
                      <LogIn className="size-4" />
                      <span>{t.nav.login}</span>
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
