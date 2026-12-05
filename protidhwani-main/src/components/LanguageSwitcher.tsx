import { Languages } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => setLanguage(language === "ta" ? "en" : "ta")}
      className={`inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary ${className}`}
      aria-label={language === "ta" ? "Switch to English" : "தமிழுக்கு மாற்று"}
      title={language === "ta" ? "English" : "தமிழ்"}
    >
      <Languages className="size-4" />
      <span>{language === "ta" ? "EN" : "தமிழ்"}</span>
    </button>
  );
}
