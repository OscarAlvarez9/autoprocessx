import { defineConfig } from "vitest/config"

// Tests unitarios de lógica pura (SEOscar Commerce: motor de precios,
// validación, y más adelante webhooks). Guía: node_modules/next/dist/docs/01-app/02-guides/testing/vitest.md
export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    environment: "node",
    include: ["lib/**/*.test.ts"],
  },
})
