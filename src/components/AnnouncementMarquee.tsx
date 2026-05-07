import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const DEFAULT_TEXT =
  "🚀 Modern Design ✦ Fast Performance ✦ Trusted Service ✦ Premium Experience ✦ Built for Growth";

export default function AnnouncementMarquee() {
  const [text, setText] = useState<string>(DEFAULT_TEXT);
  const [visible, setVisible] = useState<boolean>(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("site_content")
        .select("key,value")
        .eq("section", "marquee");
      if (data && data.length) {
        const map: Record<string, string> = {};
        data.forEach((r: any) => { map[r.key] = r.value; });
        if (map.text) setText(map.text);
        if (map.visible) setVisible(map.visible === "true");
      }
    })();
  }, []);

  if (!visible) return null;

  // Repeat content so the loop is seamless
  const phrase = ` ${text} ✦ `;

  return (
    <div
      className="marquee-strip group relative w-full overflow-hidden border-b border-border/50"
      role="region"
      aria-label="Announcements"
    >
      <div className="marquee-track flex w-max whitespace-nowrap py-2.5 will-change-transform">
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            className="px-6 text-sm sm:text-[0.95rem] font-semibold font-body tracking-wide text-foreground/85"
            aria-hidden={i > 0}
          >
            {phrase}
          </span>
        ))}
      </div>
    </div>
  );
}
