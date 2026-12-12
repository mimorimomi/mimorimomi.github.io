import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const readBooks = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/books/read" }),
  schema: z.object({
    author: z.string(),
    finishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, {
      message: "finishedAt: 有効な日付を yyyy-mm-dd 形式で入力してください",
    }),
    isbn: z.string(),
    title: z.string(),
    url: z.url(),
  }),
});

const unreadBooks = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/books/unread" }),
  schema: z.object({
    author: z.string(),
    isbn: z.string(),
    title: z.string(),
    url: z.url(),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),
    publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, {
      message: "publishedAt: 有効な日付を yyyy-mm-dd 形式で入力してください",
    }),
  }),
});

export const collections = {
  readBooks,
  unreadBooks,
  articles,
};
