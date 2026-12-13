import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

export const unduguTheme = defineTheme({
  name: "undugu-vero",
  extends: neutralTheme,
  typography: {
    scale: { base: 16, ratio: 1.2 },
    body: { family: "Inter", fallbacks: "Arial, sans-serif", weight: "normal" },
    heading: {
      family: "IBM Plex Sans",
      fallbacks: "Arial, sans-serif",
      weight: "bold",
      weights: { 1: "bold", 2: "bold", 3: "bold", 4: "bold", 5: "bold", 6: "bold" },
    },
    code: { family: "Fira Code", fallbacks: "monospace", weight: "medium" },
  },
  radius: { base: 12, multiplier: 1 },
  motion: { fast: 150, medium: 220, slow: 360, ratio: 0.8, character: "crisp" },
  tokens: {
    "--color-accent": ["#004F2E", "#F4C430"],
    "--color-on-accent": ["#FFFFFF", "#12221A"],
    "--color-background-body": ["#F6F4F1", "#0F261B"],
    "--color-background-surface": ["#FFFFFF", "#12221A"],
    "--color-background-card": ["#FFFFFF", "#183326"],
    "--color-background-muted": ["#ECE2CE", "#183326"],
    "--color-background-inverted": ["#0F261B", "#F6F4F1"],
    "--color-text-primary": ["#12221A", "#F6F4F1"],
    "--color-text-secondary": ["#42594B", "#DDE7DF"],
    "--color-icon-primary": ["#004F2E", "#F4C430"],
    "--color-icon-secondary": ["#42594B", "#DDE7DF"],
    "--color-border": ["#D4D9D2", "#385144"],
    "--color-border-emphasized": ["#006850", "#F2B635"],
    "--color-border-control": ["#617468", "#A7B6AA"],
    "--focus-outline-color": "#006850",
    "--shadow-low": "0 8px 24px light-dark(#12221A12, #00000035)",
  },
  components: {
    button: {
      base: { borderRadius: "var(--radius-full)", fontWeight: "var(--font-weight-semibold)" },
    },
    card: { base: { borderRadius: "var(--radius-container)", padding: "var(--spacing-6)" } },
  },
});
