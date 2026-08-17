import { useId, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export function Card({ id, icon: Icon, title, desc, tone, children }) {
  return (
    <section
      id={id}
      data-section={id}
      className={tone === 'info' ? 'card info-card' : 'card'}
      aria-labelledby={id ? `${id}-title` : undefined}
    >
      <div className="card-head">
        {Icon ? <Icon size={18} strokeWidth={2} /> : null}
        <h2 id={id ? `${id}-title` : undefined}>{title}</h2>
      </div>
      {desc ? <p className="card-desc">{desc}</p> : null}
      <div className="card-body">{children}</div>
    </section>
  )
}

export function TextField({ label, value, onChange, placeholder, hint }) {
  const id = useId()
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
      {hint ? <span className="field-hint">{hint}</span> : null}
    </div>
  )
}

export function SelectField({ label, value, onChange, options, hint }) {
  const id = useId()
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hint ? <span className="field-hint">{hint}</span> : null}
    </div>
  )
}

// Passwords start visible on purpose: typos in an answer file are painful to debug.
export function PasswordField({ label, value, onChange, placeholder, hint }) {
  const id = useId()
  const [hidden, setHidden] = useState(false)

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        <input
          id={id}
          type={hidden ? 'password' : 'text'}
          value={value}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => onChange(event.target.value)}
        />
        <button
          type="button"
          className="eye"
          onClick={() => setHidden((prev) => !prev)}
          aria-label={label}
          aria-pressed={hidden}
        >
          {hidden ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      {hint ? <span className="field-hint">{hint}</span> : null}
    </div>
  )
}

export function Check({ checked, onChange, label }) {
  return (
    <label className="check">
      <input type="checkbox" checked={checked} onChange={() => onChange(!checked)} />
      <span>{label}</span>
    </label>
  )
}
