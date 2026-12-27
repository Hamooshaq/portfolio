import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTypescript,
  {
    rules: {
      "react-hooks/immutability": "off"
    }
  },
  {
    ignores: [
      ".next/**",
      ".next-revision*/**",
      ".checkpoints/**",
      "node_modules/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "project/**",
      "output/**",
      ".playwright-cli/**"
    ]
  }
];

export default eslintConfig;
