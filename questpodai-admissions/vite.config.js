import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // So `npm run dev` also works locally without deploying — requests to
      // /api/* get forwarded to `vercel dev` (which serves the /api functions)
      // if you run that separately. See README for the two ways to run this locally.
    },
  },
});
