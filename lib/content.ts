import { prisma } from "@/lib/prisma";

export const defaults = {
  heroTitle: "Mohammadreza Akbarmehr",
  heroSubtitle: "Composer, Researcher, and Music Educator",
  heroIntro:
    "Mohammadreza Akbarmehr is a composer, researcher, and music educator whose work focuses on composition, music pedagogy, notation, and different approaches to musical structure and expression.",
  aboutBiography:
    "Mohammadreza Akbarmehr is a composer, researcher, and music educator based in Tehran, Iran. His work spans composition, piano pedagogy, music theory, harmony, form, orchestration, notation, and music analysis. His academic and professional background combines university-level composition studies, technical training, teaching experience, research-oriented musical practice, and a growing portfolio of original compositions.",
  education:
    "Master of Music in Composition|Iran University of Art|2022 – Present\nBachelor of Science in Electrical Engineering, Control|University of Tabriz|2018 – 2022",
  training:
    "Piano studies with Gholamreza Karimzadeh, Sovin Hosseinpour, and Amir Alavi\nHarmony, practical modulation, and counterpoint with Morteza Shirkouhi\nForm studies with Morteza Shirkouhi and Dr. Amirhossein Ramezani\nTwentieth-century and contemporary harmony with Amir Alavi\nOrchestration and composition with Amir Alavi, Dr. Amirhossein Ramezani, and Pejman Khalili\nSolfège studies with Shaya Asadi, Hossein Barzegari Mohammadi, and Morteza Shirkouhi\nParticipation in a European piano teaching methodology course under Dr. Pouyan Azadeh\nParticipation in a Russian Nikolayev piano method course under Pourya Ramezanian\nParticipation in a harmony teaching methodology course with Morteza Shirkouhi\nParticipation in film music and orchestration courses with Pejman Khalili and Dr. Amin Honarmand\nStudy of Iranian music recognition and analysis with Milad Mahmoudi",
  contactText: "For commissions, collaborations, teaching enquiries, or conversations about music and research, please get in touch.",
  email: "makbarmehr7@gmail.com",
  phone: "+98 921 558 2791",
  instagram: "https://www.instagram.com/m.akbarmehr79?igsh=aGQ4eHJ2OGE4eTh5",
  telegram: "@Mohammadreza791379",
  location: "Tehran, Iran",
  seoTitle: "Mohammadreza Akbarmehr | Composer, Researcher, and Music Educator",
  seoDescription:
    "The personal website of Mohammadreza Akbarmehr, composer, researcher, and music educator, featuring his compositions, teaching background, notation work, awards, and contact information.",
};

export type ContentMap = typeof defaults;

export async function getSiteContent(): Promise<ContentMap> {
  const rows = await prisma.siteContent.findMany();
  const stored = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  return { ...defaults, ...stored };
}
