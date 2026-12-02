import { fileURLToPath } from "node:url";
import { defineConfig } from "@vscode/test-cli";

const vscodeExecutablePath = process.env.VSCODE_TEST_EXECUTABLE_PATH ?? undefined;

export default defineConfig({
  files: fileURLToPath(new URL("../out/test/**/*.test.js", import.meta.url)),
  extensionDevelopmentPath: fileURLToPath(new URL("../", import.meta.url)),
  useInstallation: vscodeExecutablePath
    ? { fromPath: vscodeExecutablePath }
    : undefined,
});
