"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { awardSchema, contactSchema, loginSchema, portfolioSchema, publicationSchema, teachingSchema } from "@/lib/validations";
import { createSession, destroySession, requireAuth, verifyCredentials } from "@/lib/auth";
import { defaults } from "@/lib/content";

export type ActionState = { success?: boolean; message?: string; errors?: Record<string, string[]> };

function fields(formData: FormData) {
  return Object.fromEntries(formData.entries());
}

function fail(error: unknown): ActionState {
  if (error && typeof error === "object" && "flatten" in error) {
    const flattened = (error as { flatten: () => { fieldErrors: Record<string, string[]> } }).flatten();
    return { success: false, message: "Please check the highlighted fields.", errors: flattened.fieldErrors };
  }
  return { success: false, message: "Something went wrong. Please try again." };
}

export async function submitContact(_: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = contactSchema.safeParse(fields(formData));
  if (!parsed.success) return fail(parsed.error);
  await prisma.contactMessage.create({ data: parsed.data });
  revalidatePath("/admin/messages");
  return { success: true, message: "Thank you. Your message has been received." };
}

export async function login(_: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = loginSchema.safeParse(fields(formData));
  if (!parsed.success || !verifyCredentials(parsed.data.email, parsed.data.password)) {
    return { success: false, message: "The email or password is incorrect." };
  }
  await createSession(parsed.data.email);
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

export async function updateContent(formData: FormData) {
  await requireAuth();
  const allowedKeys = Object.keys(defaults);
  await prisma.$transaction(
    allowedKeys.map((key) =>
      prisma.siteContent.upsert({
        where: { key },
        update: { value: String(formData.get(key) ?? "") },
        create: { key, value: String(formData.get(key) ?? "") },
      }),
    ),
  );
  revalidatePath("/", "layout");
  redirect("/admin/content?saved=1");
}

function boolValue(formData: FormData, key: string) {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

export async function savePortfolio(id: number | null, formData: FormData) {
  await requireAuth();
  const parsed = portfolioSchema.safeParse({
    ...fields(formData),
    isFeatured: boolValue(formData, "isFeatured"),
    isPublished: boolValue(formData, "isPublished"),
  });
  if (!parsed.success) throw new Error(parsed.error.issues.map((issue) => issue.message).join("; "));
  if (id) await prisma.portfolioItem.update({ where: { id }, data: parsed.data });
  else await prisma.portfolioItem.create({ data: parsed.data });
  revalidatePath("/portfolio");
  revalidatePath("/");
  redirect("/admin/portfolio?saved=1");
}

export async function deletePortfolio(id: number) {
  await requireAuth();
  await prisma.portfolioItem.delete({ where: { id } });
  revalidatePath("/portfolio");
  revalidatePath("/admin/portfolio");
}

export async function saveTeaching(id: number | null, formData: FormData) {
  await requireAuth();
  const parsed = teachingSchema.safeParse(fields(formData));
  if (!parsed.success) throw new Error(parsed.error.issues.map((issue) => issue.message).join("; "));
  if (id) await prisma.teachingItem.update({ where: { id }, data: parsed.data });
  else await prisma.teachingItem.create({ data: parsed.data });
  revalidatePath("/portfolio");
  redirect("/admin/teaching?saved=1");
}

export async function deleteTeaching(id: number) {
  await requireAuth();
  await prisma.teachingItem.delete({ where: { id } });
  revalidatePath("/portfolio");
  revalidatePath("/admin/teaching");
}

export async function saveAward(id: number | null, formData: FormData) {
  await requireAuth();
  const parsed = awardSchema.safeParse(fields(formData));
  if (!parsed.success) throw new Error(parsed.error.issues.map((issue) => issue.message).join("; "));
  if (id) await prisma.award.update({ where: { id }, data: parsed.data });
  else await prisma.award.create({ data: parsed.data });
  revalidatePath("/portfolio");
  redirect("/admin/awards?saved=1");
}

export async function deleteAward(id: number) {
  await requireAuth();
  await prisma.award.delete({ where: { id } });
  revalidatePath("/portfolio");
  revalidatePath("/admin/awards");
}

export async function savePublication(id: number | null, formData: FormData) {
  await requireAuth();
  const parsed = publicationSchema.safeParse(fields(formData));
  if (!parsed.success) throw new Error(parsed.error.issues.map((issue) => issue.message).join("; "));
  if (id) await prisma.publicationItem.update({ where: { id }, data: parsed.data });
  else await prisma.publicationItem.create({ data: parsed.data });
  revalidatePath("/portfolio");
  redirect("/admin/publications?saved=1");
}

export async function deletePublication(id: number) {
  await requireAuth();
  await prisma.publicationItem.delete({ where: { id } });
  revalidatePath("/portfolio");
  revalidatePath("/admin/publications");
}

export async function toggleMessage(id: number, isRead: boolean) {
  await requireAuth();
  await prisma.contactMessage.update({ where: { id }, data: { isRead } });
  revalidatePath("/admin/messages");
}

export async function deleteMessage(id: number) {
  await requireAuth();
  await prisma.contactMessage.delete({ where: { id } });
  revalidatePath("/admin/messages");
}
