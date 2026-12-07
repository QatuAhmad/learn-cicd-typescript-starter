import { defineConfig, configDefaults } from "vitest/config";

export default defineConfig({
  test: {
    // only run the TypeScript tests, not the compiled copies in dist/
    exclude: [...configDefaults.exclude, "dist/**"],
  },
});
