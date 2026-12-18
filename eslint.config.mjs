import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTypescript,
  {
    ignores: [".next/**", "out/**", "node_modules/**", "next-env.d.ts", "*.config.mjs"],
  },
  {
    // Static export ships pre-optimized WebP files from /public with
    // hand-written srcset — next/image cannot optimise at runtime there.
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
];

export default eslintConfig;
