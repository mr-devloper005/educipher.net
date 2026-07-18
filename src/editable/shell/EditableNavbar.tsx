'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogIn, LogOut, Menu, PlusCircle, Search, UserPlus, UserRound, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()
  const navItems = useMemo(() => SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile').map((task) => ({ label: task.label, href: task.route })), [])
  const links = [{ label: 'Home', href: '/' }, ...navItems.slice(0, 4), { label: 'Contact', href: '/contact' }]

  return (
    <header className="sticky top-0 z-50 border-t-4 border-[#e8afbd] bg-white/95 text-[#06284b] shadow-[0_10px_35px_rgba(6,40,75,.08)] backdrop-blur-xl">
      <nav className="mx-auto flex min-h-[84px] w-full max-w-[var(--editable-container)] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-3 pr-3">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f8d4dc] transition group-hover:scale-105 group-hover:-rotate-3"><img src="/favicon.png?v=20260413" alt="" className="h-12 w-12 object-contain" /></span>
          <span className="hidden sm:block"><span className="block text-2xl font-extrabold leading-none text-[#008464]">{SITE_CONFIG.name}</span><span className="mt-1 block text-[9px] font-bold uppercase tracking-[.25em] text-[#06284b]/55">Learn · connect · grow</span></span>
        </Link>
        <div className="hidden items-center gap-1 rounded-full bg-[#fbf3e8] p-1.5 lg:flex">
          {links.map((item) => { const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`)); return <Link key={item.href} href={item.href} className={`rounded-full px-4 py-2 text-xs font-bold transition ${active ? 'bg-white text-[#008464] shadow-sm' : 'text-[#536471] hover:bg-white/70 hover:text-[#06284b]'}`}>{item.label}</Link> })}
        </div>
        <form action="/search" className="mx-auto hidden min-w-0 max-w-xs flex-1 md:flex"><label className="flex w-full items-center gap-2 rounded-full border border-[#d9e2dc] bg-white px-4 py-2.5 focus-within:border-[#008464]"><Search className="h-4 w-4 text-[#008464]" /><input name="q" type="search" placeholder="Search opportunities" className="min-w-0 flex-1 bg-transparent text-sm outline-none" /></label></form>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          {session ? <><span className="hidden max-w-32 items-center gap-2 truncate text-sm font-bold md:flex"><UserRound className="h-4 w-4 text-[#008464]" />{session.name}</span><Link href="/create" className="hidden items-center gap-2 rounded-full bg-[#008464] px-5 py-2.5 text-xs font-bold text-white transition hover:-translate-y-0.5 sm:inline-flex"><PlusCircle className="h-4 w-4" />Create</Link><button type="button" onClick={logout} className="hidden items-center gap-2 rounded-full px-3 py-2 text-xs font-bold text-[#536471] hover:bg-[#fbf3e8] sm:inline-flex"><LogOut className="h-4 w-4" />Logout</button></> : <><Link href="/login" className="hidden items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold text-[#008464] hover:bg-[#d8f3eb] sm:inline-flex"><LogIn className="h-4 w-4" />Login</Link><Link href="/signup" className="hidden items-center gap-2 rounded-full bg-[#008464] px-5 py-2.5 text-xs font-bold text-white transition hover:-translate-y-0.5 sm:inline-flex"><UserPlus className="h-4 w-4" />Sign up</Link></>}
          <button type="button" onClick={() => setOpen(!open)} className="rounded-full border border-[#d9e2dc] bg-white p-2 lg:hidden" aria-label="Toggle menu">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </nav>
      {open ? <div className="border-t border-[#d9e2dc] bg-white px-4 py-5 lg:hidden"><form action="/search" className="mb-4 flex items-center gap-2 rounded-xl bg-[#fbf3e8] px-4 py-3"><Search className="h-4 w-4 text-[#008464]" /><input name="q" placeholder="Search EDUCIPHER" className="min-w-0 flex-1 bg-transparent text-sm outline-none" /></form>{session ? <div className="mb-2 flex items-center gap-2 rounded-xl bg-[#d8f3eb] px-4 py-3 text-sm font-bold text-[#00684f]"><UserRound className="h-4 w-4" />{session.name}</div> : null}<div className="grid gap-1">{[...links, ...(session ? [{ label: 'Create', href: '/create' }] : [{ label: 'Login', href: '/login' }, { label: 'Sign up', href: '/signup' }])].map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-sm font-bold hover:bg-[#fbf3e8]">{item.label}</Link>)}</div>{session ? <button type="button" onClick={() => { logout(); setOpen(false) }} className="mt-2 flex w-full items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold"><LogOut className="h-4 w-4" />Logout</button> : null}</div> : null}
    </header>
  )
}
