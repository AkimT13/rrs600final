/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["ui-serif", "Georgia", "Times New Roman", "serif"],
        body: ["ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "Helvetica", "Arial"],
      },
      colors: {
        ink: "#101014",
        parchment: "#F5F1E8",
        parchment2: "#FBF8F1",
        brass: "#B08D2D",
        museumLine: "#D8D1C3",
      },
      boxShadow: {
        museum: "0 14px 40px rgba(16,16,20,0.10)",
      },
    },
  },
  plugins: [],
}

