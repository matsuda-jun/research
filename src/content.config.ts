import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const research = defineCollection({
  loader: glob({
    base: './src/content/research',
    pattern: '**/*.md',
  }),
});

export const collections = {
  research,
};
