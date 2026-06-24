export function ToggleSwitch({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-[#ddcfc1] bg-white px-4"><input type="checkbox" name={name} defaultChecked={defaultChecked} className="size-5 accent-[#c8906d]" /><span className="text-sm font-semibold">{label}</span></label>;
}
