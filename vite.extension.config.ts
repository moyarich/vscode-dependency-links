import { defineConfig } from "vite";

export default defineConfig(({ mode }) => ({
  build: {
    ssr: true,
    target: "node22",
    sourcemap: mode !== "production",
    minify: false,
    outDir: "out",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        extension: "src/extension/extension.ts",
        "test/extension.test": "src/test/extension.test.ts",
      },
      external: ["vscode"],
      output: {
        format: "cjs",
        exports: "named",
        entryFileNames: "[name].js",
      },
    },
  },
  ssr: {
    noExternal: true,
  },
}));
