import { useState } from 'react'
import { Mail, Github, Send, AlertCircle, MessageSquare } from 'lucide-react'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import SectionHeader from './SectionHeader'
import { personal } from '../data/portfolio'

interface FormData  { name: string; email: string; message: string }
interface FieldError { name?: string; email?: string; message?: string }

function validate(d: FormData): FieldError {
  const e: FieldError = {}
  if (!d.name.trim() || d.name.trim().length < 2)                         e.name    = 'Name must be at least 2 characters.'
  if (!d.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))    e.email   = 'Enter a valid email address.'
  if (!d.message.trim() || d.message.trim().length < 20)                  e.message = 'Message must be at least 20 characters.'
  return e
}

export default function Contact() {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>()
  const [form, setForm]       = useState<FormData>({ name: '', email: '', message: '' })
  const [errors, setErrors]   = useState<FieldError>({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm(p => ({ ...p, [name]: value }))
    if (errors[name as keyof FieldError]) setErrors(p => ({ ...p, [name]: undefined }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const fe = validate(form)
    if (Object.keys(fe).length > 0) { setErrors(fe); return }
    setSubmitted(true)
  }

  const fieldBase: React.CSSProperties = {
    width: '100%', padding: '10px 14px',
    background: 'var(--bg-2)',
    border: '1px solid var(--border-2)',
    borderRadius: '8px', color: 'var(--text)',
    fontSize: '0.875rem', outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  }

  return (
    <section id="contact" className="py-28" style={{ background: 'var(--bg-2)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          index="05 — Contact"
          title="Get In Touch"
          subtitle="Interested in collaborating or have a question? I'd be glad to hear from you."
        />

        <div
          ref={ref}
          className="grid lg:grid-cols-2 gap-14"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.65s ease, transform 0.65s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          {/* Info column */}
          <div className="space-y-6">
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-3)', lineHeight: 1.75 }}>
              I'm open to discussions about software development, academic projects, hackathons and technology in general. Whether you have a collaboration idea or just want to connect, feel free to reach out.
            </p>

            <div className="space-y-3">
              {[
                { icon: Mail,   label: 'Email',  value: personal.email, href: `mailto:${personal.email}` },
                { icon: Github, label: 'GitHub', value: `@${personal.githubHandle}`, href: personal.github, external: true },
              ].map(({ icon: Icon, label, value, href, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 p-5 rounded-xl border"
                  style={{ border: '1px solid var(--border)', background: 'var(--surface)', transition: 'border-color 0.2s, transform 0.25s, box-shadow 0.25s' }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.borderColor = 'rgba(183,243,74,0.3)'
                    el.style.transform = 'translateY(-2px)'
                    el.style.boxShadow = '0 8px 24px var(--shadow)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.borderColor = 'var(--border)'
                    el.style.transform = 'translateY(0)'
                    el.style.boxShadow = 'none'
                  }}
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'var(--accent-dim)' }}>
                    <Icon size={18} style={{ color: 'var(--accent)' }} />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest mb-0.5" style={{ color: 'var(--text-4)' }}>{label}</div>
                    <div className="text-sm font-medium" style={{ color: 'var(--text-2)' }}>{value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div
              className="flex items-start gap-3 p-4 rounded-xl border"
              style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}
            >
              <MessageSquare size={14} style={{ color: 'var(--accent)', marginTop: 1, opacity: 0.7, flexShrink: 0 }} />
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-4)' }}>
                Preferred contact is email. I typically respond within a couple of days.
              </p>
            </div>
          </div>

          {/* Form */}
          <div>
            {submitted ? (
              <div
                className="h-full flex flex-col items-center justify-center gap-5 p-10 rounded-xl text-center border"
                style={{ border: '1px solid rgba(183,243,74,0.2)', background: 'rgba(183,243,74,0.04)' }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: 'var(--accent-dim)', boxShadow: '0 0 24px var(--accent-glow)' }}
                >
                  <Send size={22} style={{ color: 'var(--accent)' }} />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--text)' }}>
                    Message Received
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--text-3)' }}>
                    Thanks for reaching out. I'll get back to you soon.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honest backend notice */}
                <div
                  className="flex items-start gap-3 p-4 rounded-xl border"
                  style={{ border: '1px solid rgba(245,166,35,0.2)', background: 'rgba(245,166,35,0.06)' }}
                >
                  <AlertCircle size={14} style={{ color: 'var(--amber)', flexShrink: 0, marginTop: 1 }} />
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--amber)', opacity: 0.85 }}>
                    No email backend is configured yet. Please email directly at{' '}
                    <a href={`mailto:${personal.email}`} className="underline underline-offset-2" style={{ color: 'var(--amber)' }}>
                      {personal.email}
                    </a>
                  </p>
                </div>

                {(['name', 'email'] as const).map(field => (
                  <div key={field}>
                    <label
                      className="block text-xs font-mono uppercase tracking-widest mb-2"
                      htmlFor={field}
                      style={{ color: 'var(--text-4)' }}
                    >
                      {field}
                    </label>
                    <input
                      id={field} name={field}
                      type={field === 'email' ? 'email' : 'text'}
                      value={form[field]} onChange={handleChange}
                      placeholder={field === 'name' ? 'Your name' : 'your@email.com'}
                      style={{ ...fieldBase, borderColor: errors[field] ? 'rgba(239,68,68,0.5)' : 'var(--border-2)' }}
                      onFocus={e => {
                        e.currentTarget.style.borderColor = 'var(--accent)'
                        e.currentTarget.style.boxShadow = '0 0 0 3px var(--accent-glow)'
                      }}
                      onBlur={e => {
                        e.currentTarget.style.borderColor = errors[field] ? 'rgba(239,68,68,0.5)' : 'var(--border-2)'
                        e.currentTarget.style.boxShadow = 'none'
                      }}
                    />
                    {errors[field] && <p className="mt-1.5 text-xs" style={{ color: '#ef4444' }}>{errors[field]}</p>}
                  </div>
                ))}

                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest mb-2" htmlFor="message" style={{ color: 'var(--text-4)' }}>
                    Message
                  </label>
                  <textarea
                    id="message" name="message" rows={5}
                    value={form.message} onChange={handleChange}
                    placeholder="Say hello or tell me about your project..."
                    style={{ ...fieldBase, resize: 'none', borderColor: errors.message ? 'rgba(239,68,68,0.5)' : 'var(--border-2)' }}
                    onFocus={e => {
                      e.currentTarget.style.borderColor = 'var(--accent)'
                      e.currentTarget.style.boxShadow = '0 0 0 3px var(--accent-glow)'
                    }}
                    onBlur={e => {
                      e.currentTarget.style.borderColor = errors.message ? 'rgba(239,68,68,0.5)' : 'var(--border-2)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  />
                  {errors.message && <p className="mt-1.5 text-xs" style={{ color: '#ef4444' }}>{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold rounded-xl"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    background: 'var(--accent)',
                    color: 'var(--accent-dark)',
                    boxShadow: '0 4px 20px var(--accent-glow)',
                    transition: 'transform 0.2s, filter 0.2s, box-shadow 0.2s',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = 'translateY(-2px)'
                    el.style.filter = 'brightness(1.08)'
                    el.style.boxShadow = '0 8px 28px var(--accent-glow)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = 'translateY(0)'
                    el.style.filter = 'brightness(1)'
                    el.style.boxShadow = '0 4px 20px var(--accent-glow)'
                  }}
                >
                  <Send size={14} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
