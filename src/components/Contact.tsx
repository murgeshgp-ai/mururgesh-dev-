import { useState } from 'react'
import { Mail, Github, MapPin, Send, Copy, Check, ArrowUpRight, RotateCcw } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { personal } from '../data/portfolio'
import {
  EASE_OUT_EXPO,
  VIEWPORT_ONCE,
  staggerContainer,
  fadeUpItem,
  scaleRevealItem,
} from './MotionPrimitives'

interface FormData {
  name: string
  email: string
  message: string
}

interface FieldError {
  name?: string
  email?: string
  message?: string
}

function validate(d: FormData): FieldError {
  const e: FieldError = {}
  if (!d.name.trim() || d.name.trim().length < 2) {
    e.name = 'Name must be at least 2 characters.'
  }
  if (!d.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
    e.email = 'Enter a valid email address.'
  }
  if (!d.message.trim() || d.message.trim().length < 20) {
    e.message = 'Message must be at least 20 characters.'
  }
  return e
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<FieldError>({})
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm(p => ({ ...p, [name]: value }))
    if (errors[name as keyof FieldError]) {
      setErrors(p => ({ ...p, [name]: undefined }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const fe = validate(form)
    if (Object.keys(fe).length > 0) {
      setErrors(fe)
      return
    }
    setSubmitted(true)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback silently if clipboard access is restricted
    }
  }

  const mailtoHref = `mailto:${personal.email}?subject=${encodeURIComponent(
    `Portfolio inquiry from ${form.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`
  )}`

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 bg-[var(--bg-2)] border-t border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          index="06. Contact"
          title="Get In Touch"
          subtitle="Interested in collaborating or have a question? I'd be glad to hear from you."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left Column: Direct Channels */}
          <motion.div variants={fadeUpItem} className="lg:col-span-5 space-y-6">
            <p className="text-[15px] leading-[1.75] text-[var(--text-3)]">
              I'm open to discussions about software development, academic projects, hackathons
              and technology in general. Whether you have a collaboration idea or just want to
              connect, feel free to reach out.
            </p>

            {/* Hairline Divided Channel List */}
            <div className="surface-card rounded-2xl divide-y divide-[var(--border)] overflow-hidden">
              {/* Email */}
              <div className="p-5 flex items-center justify-between gap-4">
                <a
                  href={`mailto:${personal.email}`}
                  className="flex items-center gap-4 min-w-0 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-dim)] text-[var(--accent)] flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[var(--text-4)] mb-0.5">Email</div>
                    <div className="font-mono-tech text-sm font-medium text-[var(--text)] group-hover:text-[var(--accent)] transition-colors truncate">
                      {personal.email}
                    </div>
                  </div>
                </a>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-lg border border-[var(--border-strong)] text-[var(--text-3)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors duration-150 cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {copied ? <Check size={13} className="text-[var(--accent)]" /> : <Copy size={13} />}
                  {copied ? 'Copied' : 'Copy'}
                </motion.button>
              </div>

              {/* GitHub */}
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 flex items-center justify-between gap-4 group hover:bg-[var(--surface-elev)] transition-colors duration-150"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-dim2)] text-[var(--accent-2)] flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105">
                    <Github size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[var(--text-4)] mb-0.5">GitHub</div>
                    <div className="font-mono-tech text-sm font-medium text-[var(--text)] group-hover:text-[var(--accent-2)] transition-colors truncate">
                      @{personal.githubHandle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-[var(--text-4)] group-hover:text-[var(--accent-2)] transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                />
              </a>

              {/* Location */}
              <div className="p-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[var(--bg-2)] text-[var(--text-3)] flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-xs text-[var(--text-4)] mb-0.5">Location</div>
                  <div className="text-sm font-medium text-[var(--text-2)]">
                    {personal.location}
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[var(--text-4)]">
              Preferred contact is email. I typically respond within a couple of days.
            </p>
          </motion.div>

          {/* Right Column: Message Form */}
          <motion.div variants={scaleRevealItem} className="lg:col-span-7">
            <div className="surface-card rounded-2xl p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, scale: 0.97, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    className="py-10 flex flex-col items-center text-center space-y-5"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[var(--accent-dim)] text-[var(--accent)] flex items-center justify-center">
                      <Check size={24} />
                    </div>
                    <div className="space-y-2 max-w-md">
                      <h3 className="font-display text-2xl font-bold text-[var(--text)]">
                        Message Ready
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--text-3)]">
                        Thanks for reaching out, {form.name}. Since no mail server is attached yet,
                        open your email client below to send your message directly to{' '}
                        <span className="font-mono-tech text-[var(--text-2)]">
                          {personal.email}
                        </span>
                        .
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold rounded-xl btn-primary whitespace-nowrap"
                      >
                        <Mail size={15} />
                        Open in Email Client
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false)
                          setForm({ name: '', email: '', message: '' })
                          setErrors({})
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium rounded-xl btn-secondary cursor-pointer whitespace-nowrap"
                      >
                        <RotateCcw size={14} />
                        Reset Form
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
                      <h3 className="font-display text-lg font-semibold text-[var(--text)]">
                        Send a Note
                      </h3>
                      <span className="text-xs text-[var(--text-4)]">
                        Or email directly at{' '}
                        <a
                          href={`mailto:${personal.email}`}
                          className="font-mono-tech text-[var(--accent)] hover:underline underline-offset-4"
                        >
                          {personal.email}
                        </a>
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-xs font-medium text-[var(--text-3)] mb-2"
                        >
                          Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          aria-invalid={Boolean(errors.name)}
                          className={`w-full px-4 py-3 text-sm rounded-xl bg-[var(--bg-2)] text-[var(--text)] placeholder:text-[var(--text-4)] border outline-none transition-colors duration-150 focus:border-[var(--accent)] ${
                            errors.name ? 'border-red-500/70' : 'border-[var(--border-strong)]'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-medium text-[var(--text-3)] mb-2"
                        >
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full px-4 py-3 text-sm rounded-xl bg-[var(--bg-2)] text-[var(--text)] placeholder:text-[var(--text-4)] border outline-none transition-colors duration-150 focus:border-[var(--accent)] ${
                            errors.email ? 'border-red-500/70' : 'border-[var(--border-strong)]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-medium text-[var(--text-3)] mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Say hello or tell me about your project..."
                        aria-invalid={Boolean(errors.message)}
                        className={`w-full px-4 py-3 text-sm rounded-xl bg-[var(--bg-2)] text-[var(--text)] placeholder:text-[var(--text-4)] border outline-none resize-none transition-colors duration-150 focus:border-[var(--accent)] ${
                          errors.message ? 'border-red-500/70' : 'border-[var(--border-strong)]'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                      )}
                    </div>

                    <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-xs text-[var(--text-4)]">
                        No email backend configured — form prepares a direct email handoff.
                      </p>
                      <button
                        type="submit"
                        className="group inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold rounded-xl btn-primary cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Send
                          size={14}
                          className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                        Send Message
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
