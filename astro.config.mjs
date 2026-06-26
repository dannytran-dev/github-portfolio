import { defineConfig } from 'astro/config';

// NOTE: when moving to the custom domain (www.danny-tran.ca):
//   1. remove the `base` line below
//   2. update `site` to 'https://www.danny-tran.ca'
//   3. add a `public/CNAME` file containing `www.danny-tran.ca`
export default defineConfig({
  site: 'https://dannytran-dev.github.io',
  base: '/github-portfolio',
  markdown: {
    shikiConfig: {
      theme: 'dracula',
    },
  },
});
