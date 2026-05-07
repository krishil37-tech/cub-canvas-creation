import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";
import ThemeToggle from "@/components/ThemeToggle";
import { supabase } from "@/integrations/supabase/client";

type NavLinkRow = {
  id: string;
  label: string;
  target: string;
  sort_order: number;
  is_visible: boolean;
};

const FALLBACK: NavLinkRow[] = [
  { id: "f1", label: "Home", target: "#home", sort_order: 1, is_visible: true },
  { id: "f2", label: "About", target: "#about", sort_order: 2, is_visible: true },
  { id: "f3", label: "Programs", target: "#programs", sort_order: 3, is_visible: true },
  { id: "f4", label: "Achievements", target: "#achievements", sort_order: 4, is_visible: true },
  { id: "f5", label: "Gallery", target: "#gallery", sort_order: 5, is_visible: true },
  { id: "f6", label: "Contact", target: "#contact", sort_order: 6, is_visible: true },
];

type NavSettings = {
  apply_label: string;
  apply_target: string;
  apply_visible: boolean;
  glass_blur: number;     // px
  glass_opacity: number;  // 0..1 background opacity multiplier
  border_opacity: number; // 0..1
  accent_color: string;   // hsl triplet "H S% L%"
};

const DEFAULT_SETTINGS: NavSettings = {
  apply_label: "Apply Now",
  apply_target: "#admissions",
  apply_visible: true,
  glass_blur: 22,
  glass_opacity: 0.55,
  border_opacity: 0.5,
  accent_color: "28 90% 52%",
};

export default function LiquidGlassNav() {
  const [links, setLinks] = useState<NavLinkRow[]>(FALLBACK);
  const [settings, setSettings] = useState<NavSettings>(DEFAULT_SETTINGS);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await (supabase as any)
        .from("nav_links")
        .select("*")
        .eq("is_visible", true)
        .order("sort_order");
      if (data && data.length) setLinks(data);
    })();

    (async () => {
      const { data } = await supabase
        .from("site_content")
        .select("key,value")
        .eq("section", "navbar");
      if (data && data.length) {
        const map: Record<string, string> = {};
        data.forEach((r: any) => { map[r.key] = r.value; });
        setSettings((s) => ({
          apply_label: map.apply_label ?? s.apply_label,
          apply_target: map.apply_target ?? s.apply_target,
          apply_visible: map.apply_visible ? map.apply_visible === "true" : s.apply_visible,
          glass_blur: map.glass_blur ? Number(map.glass_blur) : s.glass_blur,
          glass_opacity: map.glass_opacity ? Number(map.glass_opacity) : s.glass_opacity,
          border_opacity: map.border_opacity ? Number(map.border_opacity) : s.border_opacity,
          accent_color: map.accent_color ?? s.accent_color,
        }));
      }
    })();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const glassStyle: React.CSSProperties = {
    backdropFilter: `blur(${settings.glass_blur}px) saturate(160%)`,
    WebkitBackdropFilter: `blur(${settings.glass_blur}px) saturate(160%)`,
    background: `linear-gradient(135deg, hsl(var(--card) / ${settings.glass_opacity}), hsl(var(--card) / ${Math.max(
      0,
      settings.glass_opacity - 0.2
    )}))`,
    border: `1px solid hsl(var(--border) / ${settings.border_opacity})`,
  };

  const accentStyle: React.CSSProperties = {
    backgroundColor: `hsl(${settings.accent_color})`,
    color: "hsl(var(--primary-foreground))",
  };

  return (
    <nav
      className="relative left-0 right-0 z-40 mx-auto px-4 sm:px-6"
      role="navigation"
      aria-label="Main navigation"
    >
      <div
        style={glassStyle}
        className="max-w-6xl mx-auto rounded-full pl-2 pr-2 py-2 flex items-center justify-between gap-3 shadow-[0_10px_40px_-10px_hsl(var(--foreground)/0.18)] animate-fade-in-up"
      >
        <a href="#home" className="flex items-center" aria-label="IIRA Cubs Home">
          <div className="logo-surface px-2 py-1">
            <img
              src={logo}
              alt="IIRA Cubs Pre-School"
              className="h-9 w-auto object-contain protect-media"
            />
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <a key={l.id} href={l.target} className="liquid-link">
              <span>{l.label}</span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1">
          {settings.apply_visible && (
            <a
              href={settings.apply_target}
              style={accentStyle}
              className="hidden sm:inline-flex items-center justify-center font-bold font-body px-4 py-2 rounded-full text-sm hover:brightness-110 active:scale-[0.97] transition-all shadow-md"
            >
              {settings.apply_label}
            </a>
          )}
          <ThemeToggle variant="light" />
          <button
            onClick={() => setMenuOpen((m) => !m)}
            className="lg:hidden p-2 rounded-full text-foreground hover:bg-secondary transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          style={glassStyle}
          className="lg:hidden mt-2 max-w-6xl mx-auto rounded-2xl p-3 animate-fade-in-up"
        >
          <div className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.id}
                href={l.target}
                onClick={() => setMenuOpen(false)}
                className="text-foreground text-base font-semibold font-body py-3 px-4 rounded-xl hover:bg-secondary transition-colors"
              >
                {l.label}
              </a>
            ))}
            {settings.apply_visible && (
              <a
                href={settings.apply_target}
                onClick={() => setMenuOpen(false)}
                style={accentStyle}
                className="mt-2 inline-flex items-center justify-center font-bold font-body px-4 py-3 rounded-xl text-sm"
              >
                {settings.apply_label}
              </a>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
