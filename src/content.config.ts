import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
    loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        // Filled in by .githooks/pre-commit. Drafts preview as today; a build still requires it.
        published: import.meta.env.DEV ? z.coerce.date().default(() => new Date()) : z.coerce.date(),
        updated: z.coerce.date().optional(),
        imageSrc: z.string().optional(),
        imageAlt: z.string().optional(),
        tags: z.array(z.string().min(1)).optional()
    })
});

export const collections = { blog };
