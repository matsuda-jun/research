
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const profile = defineCollection({
  loader: glob({
    base: './src/content/profile',
    pattern: '**/*.md',
  }),
});

const research = defineCollection({
  loader: glob({
    base: './src/content/research',
    pattern: '**/*.md',
  }),
});

export const collections = {
  profile,
  research,
};
