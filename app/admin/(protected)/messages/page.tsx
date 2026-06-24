import { Mail, MailOpen } from "lucide-react";
import { AdminHeader } from "@/components/admin/admin-header";
import { DeleteButton } from "@/components/admin/delete-button";
import { EmptyState } from "@/components/admin/empty-state";
import { deleteMessage, toggleMessage } from "@/lib/actions";
import { formatDate } from "@/lib/utils";
import { prisma } from "@/lib/prisma";

export default async function MessagesPage() {
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return <><AdminHeader title="Messages" description="Contact form submissions are stored here. Email delivery can be connected later." />{messages.length ? <div className="space-y-4">{messages.map((message) => <article key={message.id} className={`rounded-2xl border bg-white p-5 ${message.isRead ? "border-[#e5d8cb]" : "border-[#c8906d] shadow-[0_8px_24px_rgba(87,56,36,.08)]"}`}><div className="flex flex-col justify-between gap-4 sm:flex-row"><div><div className="flex items-center gap-2">{message.isRead ? <MailOpen size={17} /> : <Mail size={17} className="text-[#9c6748]" />}<h2 className="text-xl">{message.subject}</h2></div><p className="muted mt-1 text-sm">From <a className="font-semibold text-[#5d3d2c]" href={`mailto:${message.email}`}>{message.name} · {message.email}</a></p></div><p className="muted text-xs">{formatDate(message.createdAt)}</p></div><p className="mt-5 whitespace-pre-line leading-7">{message.message}</p><div className="mt-5 flex flex-wrap items-center gap-2"><form action={toggleMessage.bind(null, message.id, !message.isRead)}><button className="min-h-10 rounded-lg border border-[#d8c8b9] px-3 text-xs font-bold">Mark as {message.isRead ? "unread" : "read"}</button></form><DeleteButton action={deleteMessage.bind(null, message.id)} /></div></article>)}</div> : <EmptyState title="No messages yet" text="New contact form submissions will appear here." />}</>;
}
