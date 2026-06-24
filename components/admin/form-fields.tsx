export function FormInput({ label, name, defaultValue = "", type = "text", required, helper }: { label: string; name: string; defaultValue?: string | number; type?: string; required?: boolean; helper?: string }) {
  return <label className="block"><span className="field-label">{label}{required ? " *" : ""}</span><input className="field" name={name} type={type} defaultValue={defaultValue} required={required} />{helper ? <span className="muted mt-1 block text-xs">{helper}</span> : null}</label>;
}

export function TextArea({ label, name, defaultValue = "", required, rows = 5, helper }: { label: string; name: string; defaultValue?: string; required?: boolean; rows?: number; helper?: string }) {
  return <label className="block"><span className="field-label">{label}{required ? " *" : ""}</span><textarea className="field" name={name} defaultValue={defaultValue} required={required} rows={rows} />{helper ? <span className="muted mt-1 block text-xs">{helper}</span> : null}</label>;
}
