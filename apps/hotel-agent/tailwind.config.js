export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
    "../../packages/shared-ui/src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#040914",
          900: "#071022",
          800: "#0c1936"
        }
      }
    }
  },
  plugins: []
};
