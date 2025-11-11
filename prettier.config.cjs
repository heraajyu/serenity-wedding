// prettier.config.cjs
module.exports = {
  plugins: [require("prettier-plugin-svelte")],
  semi: true,
  singleQuote: false,
  svelteSortOrder: "markup-scripts-options-styles",
  svelteIndentScriptAndStyle: true,
};
