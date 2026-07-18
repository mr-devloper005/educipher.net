'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, BadgeCheck, BriefcaseBusiness, CheckCircle2, Lock, Send } from 'lucide-react'
import type { TaskKey } from '@/lib/site-config'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

type DraftPost = {
  id: string
  task: TaskKey
  title: string
  category: string
  summary: string
  url: string
  image: string
  body: string
  createdAt: string
}

const STORE_KEY = 'slot4:created-posts'

const fieldClass = 'rounded-2xl border border-[#d9e2dc] bg-white px-4 py-3.5 text-sm font-bold text-[#06284b] outline-none transition placeholder:text-[#536471]/45 focus:border-[#008464] focus:ring-4 focus:ring-[#008464]/10'

const saveDraft = (draft: DraftPost) => {
  try {
    const existing = JSON.parse(window.localStorage.getItem(STORE_KEY) || '[]')
    const list = Array.isArray(existing) ? existing : []
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft, ...list].slice(0, 50)))
  } catch {
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft]))
  }
}

export default function CreatePage() {
  const { session } = useEditableLocalAuthSession()
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [summary, setSummary] = useState('')
  const [url, setUrl] = useState('')
  const [image, setImage] = useState('')
  const [body, setBody] = useState('')
  const [created, setCreated] = useState<DraftPost | null>(null)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const draft: DraftPost = {
      id: `draft-${Date.now()}`,
      task: 'classified',
      title: title.trim(),
      category: category.trim() || 'uncategorized',
      summary: summary.trim(),
      url: url.trim(),
      image: image.trim(),
      body: body.trim(),
      createdAt: new Date().toISOString(),
    }
    saveDraft(draft)
    setCreated(draft)
    setTitle('')
    setCategory('')
    setSummary('')
    setUrl('')
    setImage('')
    setBody('')
  }

  if (!session) {
    return (
      <EditableSiteShell>
        <main className="min-h-screen bg-[#fbf3e8] px-4 py-16 text-[#06284b] sm:px-6 lg:px-8">
          <section className="mx-auto grid max-w-5xl overflow-hidden rounded-[2.8rem] border border-[#d9e2dc] bg-white shadow-[0_30px_90px_rgba(6,40,75,.10)] md:grid-cols-[0.9fr_1.1fr]">
            <div className="flex min-h-80 items-center justify-center bg-[#e8afbd] p-10">
              <div className="editable-float flex h-48 w-48 items-center justify-center rounded-full border-[28px] border-white/55"><Lock className="h-20 w-20 text-[#008464]" /></div>
            </div>
            <div className="self-center p-8 sm:p-12">
              <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#008464]">{pagesContent.create.locked.badge}</p>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-[-0.05em] sm:text-6xl">Login to post a classified.</h1>
              <p className="mt-6 max-w-xl text-base font-medium leading-8 text-[#536471]">Sign in to publish a product, service, job, rental, or other classified offer on EDUCIPHER.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/login" className="inline-flex items-center gap-2 rounded-full bg-[#008464] px-6 py-3 text-sm font-extrabold text-white">Login <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/signup" className="inline-flex items-center gap-2 rounded-full border border-[#06284b] bg-white px-6 py-3 text-sm font-extrabold">Sign up</Link>
              </div>
            </div>
          </section>
        </main>
      </EditableSiteShell>
    )
  }

  return (
    <EditableSiteShell>
      <main className="min-h-screen overflow-hidden bg-[#fbf3e8] text-[#06284b]">
        <section className="relative mx-auto max-w-[var(--editable-container)] px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="pointer-events-none absolute left-0 top-10 h-24 w-24 rounded-full border-[20px] border-[#f8d4dc] editable-pulse" />
          <div className="relative grid overflow-hidden rounded-[2.8rem] border border-[#d9e2dc] bg-white shadow-[0_30px_90px_rgba(6,40,75,.10)] lg:grid-cols-[0.82fr_1.18fr]">
            <aside className="relative overflow-hidden bg-[#06284b] p-8 text-white sm:p-12 lg:p-14">
              <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border-[45px] border-[#008464]/35" />
              <div className="relative">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f8d4dc] text-[#008464]"><BriefcaseBusiness className="h-7 w-7" /></span>
                <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.28em] text-[#7de0c5]">Classified publishing workspace</p>
                <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-[-0.06em] sm:text-6xl">Post your offer with clarity.</h1>
                <p className="mt-6 max-w-lg text-base font-medium leading-8 text-white/65">Create one focused classified advertisement for a product, service, vacancy, rental, or opportunity.</p>
                <div className="mt-10 grid gap-4">
                  {['Use a clear, specific title', 'Add useful pricing and category details', 'Explain the offer and how to respond'].map((item) => <div key={item} className="flex items-center gap-3 text-sm font-bold text-white/80"><BadgeCheck className="h-5 w-5 shrink-0 text-[#7de0c5]" />{item}</div>)}
                </div>
              </div>
            </aside>

            <form onSubmit={submit} className="bg-[#fffaf4] p-6 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#008464]">Create classified</p>
                  <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.04em]">Classified details</h2>
                </div>
                <span className="rounded-full bg-[#d8f3eb] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#00684f]">{session.name}</span>
              </div>

              <div className="mt-6 grid gap-4">
                <input className={fieldClass} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Classified title" required />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input className={fieldClass} value={category} onChange={(event) => setCategory(event.target.value)} placeholder="Category" />
                  <input className={fieldClass} value={url} onChange={(event) => setUrl(event.target.value)} placeholder="Contact or website URL" />
                </div>
                <input className={fieldClass} value={image} onChange={(event) => setImage(event.target.value)} placeholder="Featured image URL" />
                <textarea className={`${fieldClass} min-h-28`} value={summary} onChange={(event) => setSummary(event.target.value)} placeholder="Brief offer summary" required />
                <textarea className={`${fieldClass} min-h-52`} value={body} onChange={(event) => setBody(event.target.value)} placeholder="Describe the item, service, job, rental, pricing, location, terms, and contact details" required />
              </div>

              {created ? (
                <div className="mt-5 rounded-2xl border border-[#8bd8c3] bg-[#d8f3eb] p-4 text-[#00684f]">
                  <p className="flex items-center gap-2 text-sm font-extrabold"><CheckCircle2 className="h-5 w-5" /> Classified submitted successfully.</p>
                  <p className="mt-1 text-sm font-semibold opacity-80">{created.title}</p>
                </div>
              ) : null}

              <button type="submit" className="mt-5 inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#008464] px-6 py-4 text-sm font-extrabold uppercase tracking-[0.18em] text-white transition hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,132,100,.25)]">
                <Send className="h-4 w-4" /> Submit classified
              </button>
            </form>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
