import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 350) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-[72px] sm:bottom-[76px] right-3.5 sm:right-5 z-40 animate-in fade-in zoom-in-95 duration-200">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={language === "fr" ? "Retour en haut" : "Back to top"}
        className="group relative flex size-10 sm:size-11 items-center justify-center rounded-xl border border-[#10B981]/35 bg-[#070b14]/90 text-[#10B981] shadow-[0_8px_24px_rgba(0,0,0,0.75),0_0_12px_rgba(16,185,129,0.2)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#10B981] hover:bg-[#10B981] hover:text-slate-950 hover:shadow-[0_0_20px_rgba(16,185,129,0.45)] active:scale-95 cursor-pointer"
      >
        <ArrowUp className="size-4.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
      </button>
    </div>
  );
}
