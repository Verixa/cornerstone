import { EleventyI18nPlugin } from "@11ty/eleventy";
import path from "path";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default function (eleventyConfig) {
  // i18n plugin
  eleventyConfig.addPlugin(EleventyI18nPlugin, {
    defaultLanguage: "en",
  });

  // Passthrough copy static assets
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy({ "CNAME": "CNAME" });

  // Load the correct translation file based on page lang
  eleventyConfig.addGlobalData("eleventyComputed", {
    i18n: (data) => {
      const lang = data.lang || "en";
      const filePath = path.join(__dirname, "src", "_data", `${lang}.json`);
      return JSON.parse(readFileSync(filePath, "utf8"));
    },
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
