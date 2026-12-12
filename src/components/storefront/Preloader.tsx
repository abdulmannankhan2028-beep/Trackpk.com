import { useEffect, useState } from "react";

/** Full-black intro screen with the brand name, shown once when the site first opens (0.8 s in total). */
export function Preloader() {
  const [phase, setPhase] = useState<"show" | "fade" | "gone">("show");

  useEffect(() => {
    const fade = window.setTimeout(() => setPhase("fade"), 500);
    const gone = window.setTimeout(() => setPhase("gone"), 800);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(gone);
    };
  }, []);

  if (phase === "gone") return null;
  return (
    <div className={`site-preloader${phase === "fade" ? " is-fading" : ""}`} aria-hidden="true">
      <span className="site-preloader__name">
        {"TRACK.PK".split("").map((ch, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.040}s` }}>
            {ch}
          </span>
        ))}
      </span>
    </div>
  );
}
