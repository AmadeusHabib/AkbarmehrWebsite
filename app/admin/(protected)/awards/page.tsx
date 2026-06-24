import Link from "next/link";
import { AdminHeader } from "@/components/admin/admin-header";
import { DeleteButton } from "@/components/admin/delete-button";
import { EmptyState } from "@/components/admin/empty-state";
import { FormInput, TextArea } from "@/components/admin/form-fields";
import { deleteAward, saveAward } from "@/lib/actions";
import { prisma } from "@/lib/prisma";

export default async function AwardsAdminPage({ searchParams }: { searchParams: Promise<{ edit?: string; saved?: string }> }) {
  const query = await searchParams;
  const [items, editing] = await Promise.all([prisma.award.findMany({ orderBy: { createdAt: "desc" } }), query.edit ? prisma.award.findUnique({ where: { id: Number(query.edit) } }) : null]);
  return <><AdminHeader title="Awards" description="Add professional recognition when it becomes available; awards appear within Portfolio." />{query.saved ? <p className="mb-5 rounded-xl bg-[#e7f3e9] px-4 py-3 text-sm text-[#386047]">Award saved.</p> : null}<div className="grid gap-7 xl:grid-cols-[.75fr_1.25fr]"><form action={saveAward.bind(null, editing?.id ?? null)} className="h-fit space-y-5 rounded-2xl border border-[#e5d8cb] bg-white p-6"><h2 className="text-2xl">{editing ? "Edit award" : "Add award"}</h2><FormInput label="Award title" name="title" defaultValue={editing?.title} required /><FormInput label="Year" name="year" defaultValue={editing?.year} /><TextArea label="Description" name="description" defaultValue={editing?.description} rows={5} /><div className="flex gap-3"><button className="min-h-11 rounded-full bg-[#211a16] px-5 text-sm font-bold text-white">{editing ? "Save changes" : "Add award"}</button>{editing ? <Link href="/admin/awards" className="inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-bold">Cancel</Link> : null}</div></form><div>{items.length ? <div className="overflow-hidden rounded-2xl border border-[#e5d8cb] bg-white"><table className="admin-table"><thead><tr><th>Award</th><th>Year</th><th>Actions</th></tr></thead><tbody>{items.map((item) => <tr key={item.id}><td><p className="font-semibold">{item.title}</p><p className="muted mt-1 text-xs">{item.description}</p></td><td>{item.year}</td><td><div className="flex flex-wrap"><Link href={`/admin/awards?edit=${item.id}`} className="inline-flex min-h-10 items-center px-3 text-xs font-bold">Edit</Link><DeleteButton action={deleteAward.bind(null, item.id)} /></div></td></tr>)}</tbody></table></div> : <EmptyState title="No awards yet" text="The public section stays hidden until an award is added." />}</div></div></>;
}
