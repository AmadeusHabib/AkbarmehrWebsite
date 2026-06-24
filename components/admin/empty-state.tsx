export function EmptyState({ title, text }: { title: string; text: string }) {
  return <div className="rounded-2xl border border-dashed border-[#d6c5b5] p-10 text-center"><h2 className="text-2xl">{title}</h2><p className="muted mt-2">{text}</p></div>;
}
