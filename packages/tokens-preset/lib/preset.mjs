// ../../node_modules/@pandacss/dev/dist/index.mjs
function definePreset(preset2) {
  return preset2;
}

// src/preset.ts
var preset = definePreset({
  name: "tokens-preset",
  theme: {
    semanticTokens: {
      colors: {
        brand: {
          primary: { value: "#ff0000" },
          secondary: { value: "#00ff00" }
        }
      }
    }
  }
});
export {
  preset
};
