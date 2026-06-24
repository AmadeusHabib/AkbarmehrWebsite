export function SectionTitle({ label, title, text }: { label?: string; title: string; text?: string }) {
  return (
    <div className="max-w-3xl">
      {label ? <p className="label mb-5">{label}</p> : null}
      <h2 className="section-title text-balance">{title}</h2>
      {text ? <p className="body-large muted mt-6 max-w-2xl">{text}</p> : null}
    </div>
  );
}
