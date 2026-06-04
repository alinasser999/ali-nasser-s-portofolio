import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1320px" },
    },
    extend: {
      /* =========================================================
         BLUE HOUR PALETTE — cinematic evening horizon
         deep charcoal sky · warm amber horizon · warm ivory · stone
         ========================================================= */
      colors: {
        background: "#E9E7E2",   // warm light gray
        surface:    "#F1EFEA",   // lifted surface
        card:       "#F5F3EE",   // card background (subtle raise)
        foreground: "#1A1A1A",   // near-black warm
        muted:      "#5F5C57",   // warm gray (AA on bg)
        silver: {
          DEFAULT: "#8A8780",
          soft:    "#6F6C66",
          bright:  "#A8A49C",
        },
        warm: {
          DEFAULT: "#1A1A1A",   // remapped: accent → near-black
          soft:    "#444444",
          bright:  "#666666",
        },
        cosmic: {
          DEFAULT: "#DAD8D2",
          bright:  "#CFCDC6",
          glow:    "rgba(0, 0, 0, 0.04)",
        },
        accent: "#7E98B8",
        nebula: "#E9E7E2",
        line:   "rgba(0, 0, 0, 0.10)",
        // compat aliases (remapped to near-black)
        gold: { DEFAULT: "#1A1A1A", soft: "#444444" },
        beige: "#1A1A1A",
      },
      fontFamily: {
        sans:      ["var(--font-inter)", "system-ui", "sans-serif"],
        display:   ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        editorial: ["var(--font-editorial)", "Georgia", "serif"],
      },
      fontSize: {
        hero:           ["clamp(4rem, 10vw, 9rem)",   { lineHeight: "0.92", letterSpacing: "-0.04em" }],
        display:        ["clamp(2.5rem, 6vw, 5rem)",  { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        "hero-editorial": ["clamp(3rem, 7vw, 6.5rem)", { lineHeight: "0.9", letterSpacing: "-0.03em" }],
      },
      letterSpacing: {
        tightest: "-0.05em",
        widest2:  "0.35em",
      },
      maxWidth: { prose2: "65ch" },
      borderRadius: { "4xl": "2rem", "5xl": "2.75rem" },
      boxShadow: {
        glow:        "0 0 0 1px rgba(0,0,0,0.05), 0 24px 60px -28px rgba(0,0,0,0.18)",
        "glow-lg":   "0 30px 70px -22px rgba(0,0,0,0.22)",
        "glow-warm": "0 22px 55px -18px rgba(0,0,0,0.20)",
        soft:        "0 30px 80px -45px rgba(0,0,0,0.30)",
        inset:       "inset 0 1px 0 0 rgba(255,255,255,0.65)",
        portrait:    "0 40px 120px -45px rgba(0,0,0,0.40), 0 16px 40px -24px rgba(0,0,0,0.25)",
      },
      backgroundImage: {
        "accent-gradient":  "linear-gradient(120deg, #1A1A1A 0%, #444444 50%, #1A1A1A 100%)",
        "warm-gradient":    "linear-gradient(120deg, #1A1A1A 0%, #444444 50%, #1A1A1A 100%)",
        "stone-gradient":   "linear-gradient(120deg, #6F6C66 0%, #A8A49C 50%, #6F6C66 100%)",
        "warm-radial":      "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.06), transparent 60%)",
        // legacy aliases
        "gold-gradient":    "linear-gradient(120deg, #1A1A1A 0%, #444444 50%, #1A1A1A 100%)",
        "gold-radial":      "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.06), transparent 60%)",
        "cosmic-radial":    "radial-gradient(circle at 50% 0%, rgba(0,0,0,0.06), transparent 65%)",
        "silver-gradient":  "linear-gradient(120deg, #6F6C66 0%, #A8A49C 50%, #6F6C66 100%)",
        "horizon-mesh": [
          "radial-gradient(ellipse 90% 55% at 50% 65%, rgba(0,0,0,0.03), transparent 65%)",
          "radial-gradient(ellipse 70% 60% at 18% 80%, rgba(0,0,0,0.02), transparent 55%)",
          "radial-gradient(ellipse 75% 45% at 82% 15%, rgba(0,0,0,0.04), transparent 60%)",
        ].join(", "),
        "space-mesh": [
          "radial-gradient(ellipse 90% 55% at 50% 65%, rgba(0,0,0,0.03), transparent 65%)",
          "radial-gradient(ellipse 70% 60% at 18% 80%, rgba(0,0,0,0.02), transparent 55%)",
          "radial-gradient(ellipse 75% 45% at 82% 15%, rgba(0,0,0,0.04), transparent 60%)",
        ].join(", "),
        "grid-fade": "linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)",
      },
      backgroundSize: { grid: "100px 100px" },
      transitionTimingFunction: {
        luxe:      "cubic-bezier(0.22, 1, 0.36, 1)",
        "luxe-in": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to:   { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          from: { transform: "translateX(-50%)" },
          to:   { transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-22px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%":      { transform: "translate3d(0,-34px,0)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%":      { opacity: "0.85", transform: "scale(1.06)" },
        },
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%":      { backgroundPosition: "100% 50%" },
        },
        shimmer:       { "100%": { transform: "translateX(100%)" } },
        "spin-slow":   { to: { transform: "rotate(360deg)" } },
        "border-flow": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%":      { backgroundPosition: "100% 50%" },
        },
        aurora: {
          "0%, 100%": { transform: "translate(-10%, -10%) rotate(0deg)" },
          "50%":      { transform: "translate(10%, 10%) rotate(8deg)" },
        },
        // horizon glow — slow atmospheric breath
        "horizon-breathe": {
          "0%, 100%": { opacity: "0.75", transform: "scaleX(0.98)" },
          "50%":      { opacity: "1",    transform: "scaleX(1.01)" },
        },
        // fog bands drifting in opposite directions
        "fog-drift-a": {
          "0%":   { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-8%)" },
        },
        "fog-drift-b": {
          "0%":   { transform: "translateX(-4%)" },
          "100%": { transform: "translateX(7%)" },
        },
        // ambient light bloom (warm, slow)
        "light-bloom": {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%":      { opacity: "0.88", transform: "scale(1.04)" },
        },
        // halo-pulse kept as alias
        "halo-pulse": {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%":      { opacity: "0.88", transform: "scale(1.04)" },
        },
      },
      animation: {
        marquee:            "marquee 38s linear infinite",
        "marquee-reverse":  "marquee-reverse 38s linear infinite",
        float:              "float 7s ease-in-out infinite",
        "float-slow":       "float-slow 11s ease-in-out infinite",
        "pulse-glow":       "pulse-glow 6s ease-in-out infinite",
        "gradient-pan":     "gradient-pan 8s ease infinite",
        "spin-slow":        "spin-slow 26s linear infinite",
        "border-flow":      "border-flow 6s ease infinite",
        aurora:             "aurora 18s ease-in-out infinite",
        "horizon-breathe":  "horizon-breathe 10s ease-in-out infinite",
        "fog-drift-a":      "fog-drift-a 28s linear alternate infinite",
        "fog-drift-b":      "fog-drift-b 38s linear alternate infinite",
        "light-bloom":      "light-bloom 10s ease-in-out infinite",
        "halo-pulse":       "halo-pulse 10s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
