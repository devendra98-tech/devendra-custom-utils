import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: "src/index.ts", // Use relative path instead of path.resolve
      name: "DevendraCustomUtils",
      fileName: (format) => `devendra-custom-utils.${format}.js`,
    },
    rollupOptions: {
      // Exclude peer dependencies from the bundle
      external: ["react", "react-dom"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});
