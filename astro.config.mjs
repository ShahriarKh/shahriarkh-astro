// @ts-check
import { defineConfig } from "astro/config";

import expressiveCode from "astro-expressive-code";

// https://astro.build/config
export default defineConfig({
  devToolbar: {
    enabled: false,
  },
  integrations: [
    expressiveCode({
      themes: ["github-dark-default"],
      styleOverrides: {
        codeFontFamily: "CommitMonoV143",
        uiFontFamily: "inherit",
        frames: {
          shadowColor: "none",
        },
      },
    }),
  ],
});
