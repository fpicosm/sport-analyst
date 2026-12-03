import vuePlugin from "eslint-plugin-vue";
import { parser as tsParser } from "typescript-eslint";
import vueParser from "vue-eslint-parser";

export default [
  {
    files: ["src/**/*.vue"],

    plugins: { vue: vuePlugin },

    languageOptions: {
      parser: vueParser,

      parserOptions: {
        parser: tsParser,
        sourceType: "module",
      },
    },

    rules: {
      "vue/block-order": [
        "error",
        {
          order: [
            // Tag order in SFC
            "script:not([setup])",
            "script[setup]",
            "template",
            "style",
          ],
        },
      ],

      "vue/component-name-in-template-casing": [
        "error",
        "PascalCase",
        { registeredComponentsOnly: false },
      ],
    },
  },
];
