// Shared Tailwind CSS configuration — Material Design 3 tokens
// Loaded by all HTML pages before Tailwind processes

tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "tertiary-container": "#005e3f",
        "error": "#ba1a1a",
        "on-secondary-fixed": "#002109",
        "surface-container-low": "#f2f4f6",
        "on-secondary": "#ffffff",
        "primary-container": "#1b5e20",
        "tertiary": "#00442d",
        "primary": "#00450d",
        "on-tertiary-fixed-variant": "#005236",
        "primary-fixed": "#acf4a4",
        "tertiary-fixed": "#6ffbbe",
        "outline": "#717a6d",
        "on-error-container": "#93000a",
        "inverse-on-surface": "#eff1f3",
        "surface-bright": "#f7f9fb",
        "tertiary-fixed-dim": "#4edea3",
        "on-tertiary": "#ffffff",
        "secondary-fixed": "#6bff8f",
        "on-error": "#ffffff",
        "inverse-surface": "#2d3133",
        "secondary-fixed-dim": "#4ae176",
        "outline-variant": "#c0c9bb",
        "surface-variant": "#e0e3e5",
        "surface-container-high": "#e6e8ea",
        "on-tertiary-fixed": "#002113",
        "on-primary-container": "#90d689",
        "secondary-container": "#6bff8f",
        "surface-dim": "#d8dadc",
        "on-surface-variant": "#41493e",
        "surface-container": "#eceef0",
        "surface-container-lowest": "#ffffff",
        "secondary": "#006e2f",
        "surface": "#f7f9fb",
        "background": "#f7f9fb",
        "on-background": "#191c1e",
        "on-secondary-container": "#007432",
        "on-surface": "#191c1e",
        "surface-tint": "#2a6b2c",
        "error-container": "#ffdad6",
        "primary-fixed-dim": "#91d78a",
        "on-secondary-fixed-variant": "#005321",
        "surface-container-highest": "#e0e3e5",
        "on-primary-fixed-variant": "#0c5216",
        "on-tertiary-container": "#4ddda2",
        "on-primary-fixed": "#002203",
        "on-primary": "#ffffff",
        "inverse-primary": "#91d78a"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "1rem",
        xl: "1.25rem",
        full: "9999px"
      },
      fontFamily: {
        headline: ["Manrope", "sans-serif"],
        body: ["Inter", "sans-serif"],
        label: ["Inter", "sans-serif"]
      }
    },
  },
};
