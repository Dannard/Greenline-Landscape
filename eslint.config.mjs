import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "pb_data/**",
      "pb_migrations/**",
      "public/**"
    ]
  },
  ...nextVitals,
  ...nextTypeScript
];
