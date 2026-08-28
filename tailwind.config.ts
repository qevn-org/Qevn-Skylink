import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F5F7F9",
        surface: {
          DEFAULT: "#FFFFFF",
          secondary: "#F8FAFC",
          subtle: "#F1F5F8",
          elevated: "#FFFFFF",
        },
        border: {
          DEFAULT: "#DDE3E8",
          subtle: "#EAEFF3",
          focus: "#356B8C",
        },
        text: {
          primary: "#17212B",
          secondary: "#5F6B76",
          muted: "#89939D",
        },
        accent: {
          DEFAULT: "#356B8C",
          hover: "#2C5B77",
          light: "#EDF4F8",
          border: "#B8D3E5",
        },
        status: {
          normal: "#3F7D5A",
          normalBg: "#EAF4EE",
          normalBorder: "#C2E2CC",
          warning: "#B7791F",
          warningBg: "#FDF6EA",
          warningBorder: "#F3DCB1",
          critical: "#B84A4A",
          criticalBg: "#FDF0F0",
          criticalBorder: "#F5CCCC",
          info: "#356B8C",
          infoBg: "#EDF4F8",
          infoBorder: "#D1E3EF",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      borderRadius: {
        DEFAULT: "4px",
        sm: "4px",
        md: "6px",
        lg: "8px",
      },
    },
  },
  plugins: [],
};
export default config;
