import { PrismaClient } from "@prisma/client";
import { defaults } from "../lib/content";
import { slugify } from "../lib/utils";

const prisma = new PrismaClient();

const works = [
  ["Symphonic Movement for Large Orchestra", "Orchestral Composition"],
  ["Suite for Symphonic Orchestra", "Orchestral Composition"],
  ["Sonata for Piano Trio, Cello, and Clarinet", "Chamber Music"],
  ["Divertimento for String Quartet", "Chamber Music"],
  ["Lied for Tenor and Piano", "Vocal Music"],
  ["Ten Miniatures for Piano Based on Folk Music Soundscapes", "Piano / Folk-Inspired Music"],
  ["Miniature for String Orchestra", "String Orchestra"],
  ["Whisper of Death for Ensemble", "Ensemble Music"],
];

const abilities = [
  "Piano teaching using Russian and European methods",
  "Sibelius music notation software",
  "Harmony and form based on Russian, German, and American schools",
  "Practical harmony and modulation",
  "Music theory and music writing",
  "Music listening, perception, and understanding",
];

const experiences = [
  ["Piano Instructor at Kook va Ava Academy", "2023 – Present"],
  ["Structured piano teaching using the Nikolayev method for children", "2023 – Present"],
  ["Instructor of Creative Listening / Music Perception course at Kook va Ava Academy", "2024 – 2025"],
  ["Instructor of a comprehensive contemporary Sibelius notation course at Pejvak Academy", "2024"],
];

async function main() {
  for (const [key, value] of Object.entries(defaults)) {
    await prisma.siteContent.upsert({ where: { key }, update: {}, create: { key, value } });
  }

  for (const [index, [title, category]] of works.entries()) {
    const slug = slugify(title);
    await prisma.portfolioItem.upsert({
      where: { slug },
      update: {},
      create: {
        title,
        slug,
        category,
        shortDescription: `An original work exploring form, color, and musical expression through ${category.toLowerCase()}.`,
        longDescription: "This project entry is ready for the composer to expand with programme notes, performance history, recordings, and score links from the admin panel.",
        isFeatured: index < 3,
        isPublished: true,
      },
    });
  }

  if ((await prisma.teachingItem.count()) === 0) {
    await prisma.teachingItem.createMany({
      data: [
        ...abilities.map((title, order) => ({ title, type: "ability", order })),
        ...experiences.map(([title, year], order) => ({ title, year, type: "experience", order })),
      ],
    });
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
