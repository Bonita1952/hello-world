/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Harmony for Youth brand palette — navy + mustard (confirmed by Cathy)
        navy: {
          DEFAULT: "#1B2A4A",
          deep: "#141F38",
          soft: "#2C3E63",
        },
        mustard: {
          DEFAULT: "#E0A526",
          deep: "#C88F16",
        },
        cream: "#F7F4EC",
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1160px",
      },
    },
  },
  plugins: [],
};
