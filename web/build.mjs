#!/usr/bin/env node

import { rolldown } from 'rolldown'

const bundle = await rolldown({
  input: "./index.html",
  plugins: [
    {
      name: 'foo',
      async closeBundle() {
        const bundle2 = await rolldown({ input: './public/sw.js' })
        await bundle2.generate({
          inlineDynamicImports: true
        })
      }
    }
  ]
});
await bundle.generate()
