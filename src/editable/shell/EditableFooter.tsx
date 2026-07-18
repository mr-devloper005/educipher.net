'use client'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableFooter() {
  const tasks = SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile')
  const { session, logout } = useEditableLocalAuthSession()
  return <footer className="relative overflow-hidden bg-[#06284b] text-white"><div className="absolute -top-16 left-1/2 h-32 w-[110%] -translate-x-1/2 rounded-[50%] bg-[#fbf3e8]" /><div className="mx-auto grid max-w-[var(--editable-container)] gap-10 px-4 pb-12 pt-28 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-8"><div><Link href="/" className="group inline-flex items-center gap-4"><span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white transition group-hover:scale-105"><img src="/favicon.png?v=20260413" alt="" className="h-12 w-12 object-contain" /></span><span className="text-3xl font-extrabold">{SITE_CONFIG.name}</span></Link><p className="mt-4 max-w-md text-sm leading-7 text-white/65">{globalContent.footer.description}</p></div><div><h3 className="text-[10px] font-bold uppercase tracking-[.26em] text-[#7de0c5]">Explore</h3><div className="mt-4 grid gap-2">{tasks.map((task) => <Link key={task.key} href={task.route} className="inline-flex items-center gap-2 text-sm text-white/65 hover:text-white">{task.label}<ArrowUpRight className="h-3.5 w-3.5" /></Link>)}</div></div><div><h3 className="text-[10px] font-bold uppercase tracking-[.26em] text-[#7de0c5]">Community</h3><div className="mt-4 grid gap-2">{[['About','/about'],['Contact','/contact'],...(session ? [['Create','/create']] : [['Login','/login'],['Sign up','/signup']])].map(([label,href]) => <Link key={href} href={href} className="text-sm text-white/65 hover:text-white">{label}</Link>)}{session ? <button type="button" onClick={logout} className="mt-2 w-fit rounded-full border border-white/25 px-4 py-2 text-sm font-bold hover:bg-white hover:text-[#06284b]">Logout</button> : null}</div></div></div><div className="border-t border-white/10 px-4 py-5 text-center text-xs tracking-[.12em] text-white/45">© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</div></footer>
}
