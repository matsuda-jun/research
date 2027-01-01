
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const contents = defineCollection({
  loader: glob({
    base: './src/content',
    pattern: '**/*.md',
  }),
});

export const collections = {
  contents,
};
