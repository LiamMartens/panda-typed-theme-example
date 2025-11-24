import { defineConfig } from '@pandacss/dev'
import { preset } from 'theme-preset/preset'
import { preset as tokens } from 'tokens-preset/preset'

export default defineConfig({
  preflight: true,
  presets: [tokens, preset],
  include: ['./**/*/*.{ts,tsx}'],
  theme: {
    extend: {
      tokens: {
        colors: {
          brand: {
            tertiary: {
              value: '#0000ff'
            }
          }
        }
      }
    }
  }
})

