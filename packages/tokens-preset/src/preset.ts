import { definePreset } from '@pandacss/dev';

export const preset = definePreset({
  name: 'tokens-preset',
  theme: {
    semanticTokens: {
      colors: {
        brand: {
          primary: { value: '#ff0000' },
          secondary: { value: '#00ff00' },
        }
      }
    }
  }
})