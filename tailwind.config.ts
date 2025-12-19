import { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#3b82f6",
          600: "#2563eb", //will be used as - primary-600
          700: "#1d4ed8",
        },
        secondary: {
          500: "#8b5cf6",
          600: "#7c3aed",
        },
        neutral: {
          50: "#fafafa",
          100: "#f5f5f5",
          500: "#737373",
          900: "#171717",
        },
        success: "#22c55e",
        error: "#ef4444",
        warning: "#f59e0b",
      },
      //   fontFamily: {
      //     sans: ["Inter", "system-ui", "sans-serif"],
      //     heading: ["Poppins", "sans-serif"],
      //   },

      fontSize: {
        xs: "0.75rem", // 12px
        sm: "0.875rem", // 14px
        base: "1rem", // 16px
        lg: "1.125rem", // 18px
        xl: "1.25rem", // 20px
        "2xl": "1.5rem", // 24px
        "3xl": "1.875rem", // 30px
        "4xl": "2.25rem", // 36px
      },

      spacing: {
        "18": "4.5rem", // 72px
        "88": "22rem", // 352px
      },

      borderRadius: {
        none: "0",
        sm: "0.25rem", // 4px
        md: "0.5rem", // 8px
        lg: "0.75rem", // 12px
        xl: "1rem", // 16px
        "2xl": "1.5rem", // 24px
        full: "9999px",
      },

      boxShadow: {
        card: "0 2px 8px rgba(0, 0, 0, 0.1)",
        "card-hover": "0 8px 24px rgba(0, 0, 0, 0.15)",
        dropdown: "0 4px 12px rgba(0, 0, 0, 0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
