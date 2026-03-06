import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import path from "path";

export default defineConfig({
    plugins: [react(), dts()],
    build: {
        lib: {
            entry: "src/components/index.ts",
            name: "NotAUI",
            fileName: "notaui",
            formats: ["es", "cjs"],
        },
        cssCodeSplit: false,
        rollupOptions: {
            external: ["react", "react-dom"],
        },
    },
    resolve: {
        alias: {
            "@components": path.resolve(__dirname, "src/components"),
            "@utils": path.resolve(__dirname, "src/utils"),
            "@styles": path.resolve(__dirname, "src/styles"),
            "@": path.resolve(__dirname, "src"),
        },
    },
});
