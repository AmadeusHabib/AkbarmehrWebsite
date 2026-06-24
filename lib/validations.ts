import { z } from "zod";

const optionalUrl = z.union([z.literal(""), z.string().url("Enter a valid URL")]);

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Please enter a valid email address").max(120),
  subject: z.string().trim().min(3, "Please add a subject").max(140),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(3000),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const portfolioSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens"),
  shortDescription: z.string().trim().min(3).max(320),
  longDescription: z.string().trim().max(5000),
  category: z.string().trim().min(2).max(100),
  year: z.string().trim().max(30),
  imageUrl: optionalUrl,
  audioUrl: optionalUrl,
  scoreUrl: optionalUrl,
  externalUrl: optionalUrl,
  instagramUrl: optionalUrl,
  isFeatured: z.boolean(),
  isPublished: z.boolean(),
});

export const teachingSchema = z.object({
  title: z.string().trim().min(2).max(180),
  description: z.string().trim().max(1000),
  type: z.enum(["ability", "experience"]),
  year: z.string().trim().max(60),
  order: z.coerce.number().int().min(0).max(999),
});

export const awardSchema = z.object({
  title: z.string().trim().min(2).max(180),
  year: z.string().trim().max(30),
  description: z.string().trim().max(1000),
});

export const publicationSchema = z.object({
  title: z.string().trim().min(2).max(180),
  author: z.string().trim().max(180),
  publisher: z.string().trim().max(180),
  year: z.string().trim().max(30),
  description: z.string().trim().max(1500),
});
