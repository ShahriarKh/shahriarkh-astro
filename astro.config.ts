import { defineConfig } from "astro/config";

import expressiveCode from "astro-expressive-code";

// https://astro.build/config
export default defineConfig({
  site: "https://shahriarkh.github.io", //"https://shahriarkh.com",
  base: "/shahriarkh-astro",
  devToolbar: {
    enabled: false,
  },
  integrations: [
    expressiveCode({
      themes: ["dark-plus"],
      // "github-dark-dimmed", laserwave, poimanders
      // themes: [
      //   // "github-dark",
      //   {
      //     name: "shahriar",
      //     type: "dark",

      //     colors: {
      //       "editor.background": "#000000",
      //       "editor.foreground": "#ffffff",
      //     },

      //     tokenColors: [
      //       {
      //         scope: "constant",
      //         settings: { foreground: "#ff0000" },
      //       },
      //       {
      //         scope: "keyword, storage",
      //         settings: { foreground: "#00ff00" },
      //       },
      //       {
      //         scope: "variable",
      //         settings: { foreground: "#0000ff" },
      //       },
      //       {
      //         scope: "comment",
      //         settings: { foreground: "#444" },
      //       },
      //     ],
      //   },
      // ],
      frames: false,
      styleOverrides: {
        codeFontFamily: "var(--code-font)",
        uiFontFamily: "inherit",
        codeFontSize: "0.8rem",
        // borderRadius: "4px",
        // codePaddingBlock: "8px",
        // uiPaddingBlock: "0",
        borderWidth: "0px",
        codeBackground: "black",

        // frames: {
        //   shadowColor: "none",
        // },
      },
    }),
  ],
});
