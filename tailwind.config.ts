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
        mc: {
          light: "#42B3E5",
          blue: "#0384CE",
          dark: "#3156A3",
          green: "#7CBA3D",
          orange: "#FFA800",
          red: "#F37548",
          turquoise: "#00B6CC",
          violet: "#9187C4",
        },
        surface: {
          DEFAULT: "#ffffff",
          muted: "#f8f8f8",
          section: "#f0f0f0",
        },
        text: {
          DEFAULT: "#444444",
          muted: "#888888",
          heading: "#333333",
        },
      },
      fontFamily: {
        sans: ["var(--font-source-sans)", "Source Sans Pro", "sans-serif"],
        serif: ["var(--font-pt-serif)", "PT Serif", "serif"],
        alt: ["var(--font-open-sans)", "Open Sans", "sans-serif"],
      },
      maxWidth: {
        container: "1170px",
      },
      boxShadow: {
        card: "0 2px 8px rgba(0,0,0,0.08)",
        header: "0 1px 3px rgba(0,0,0,0.06)",
      },
      spacing: {
        "section-y": "90px",
        "section-y-sm": "60px",
      },
    },
  },
  plugins: [],
};

export default config;
