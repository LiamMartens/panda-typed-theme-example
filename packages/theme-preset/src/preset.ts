import { definePreset, defineRecipe } from "@pandacss/dev";
import { preset as tokens } from 'tokens-preset/preset';
import { css } from '../styled-system/css'

export const preset = definePreset({
  name: 'preset',
  presets: [tokens],
  theme: {
    recipes: {
      button: defineRecipe({
        className: 'button',
        base: css.raw({
          bg: 'brand.primary',
          padding: '10px'
        })
      })
    },
  }
})