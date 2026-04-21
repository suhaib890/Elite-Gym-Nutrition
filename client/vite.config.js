import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  server: {
    port: 5173
  },
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        gym: resolve(__dirname, "Gym.html"),
        weightLoss: resolve(__dirname, "weight-loss.html"),
        muscleBuild: resolve(__dirname, "muscle-build.html"),
        weightGain: resolve(__dirname, "weight-gain.html"),
        bulkProtocol: resolve(__dirname, "bulk1.html"),
        bulkMeal: resolve(__dirname, "Bulkmeal.html"),
        supplements: resolve(__dirname, "supplements.html")
      }
    }
  }
});
