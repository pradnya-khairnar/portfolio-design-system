/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./.storybook/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
          soft: "var(--color-primary-soft)",
          border: "var(--color-primary-border)",
        },
        "on-primary": "var(--color-on-primary)",
        page: "var(--color-page)",
        surface: { DEFAULT: "var(--color-surface)", dark: "var(--color-surface-dark)" },
        border: { DEFAULT: "var(--color-border)", strong: "var(--color-border-strong)" },
        heading: "var(--color-heading)",
        body: "var(--color-body)",
        muted: "var(--color-muted)",
      },
      fontFamily: {
        heading: "var(--font-heading)",
        body: "var(--font-body)",
        mono: "var(--font-mono)",
      },
      fontWeight: {
        medium: "var(--font-weight-medium)",
        semibold: "var(--font-weight-semibold)",
        bold: "var(--font-weight-bold)",
        extrabold: "var(--font-weight-extrabold)",
      },
      letterSpacing: { tight: "var(--tracking-tight)", widest: "var(--tracking-widest)" },
      borderRadius: { md: "var(--radius-md)", card: "var(--radius-card)", pill: "var(--radius-pill)" },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        accent: "var(--shadow-accent)",
      },
    },
  },
};