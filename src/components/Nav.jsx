import { useEffect, useState } from 'react'
import { Menu, X, Download, Sun, Moon } from 'lucide-react'
import { profile } from '../data/profile'
const links = ['About','Work','Experience','Expertise','Contact']

export function CvButton({ className = 'btn' }) {
  const { cvFile, email } = profile
  return <a className={className} href={cvFile ? import.meta.env.BASE_URL + cvFile : `mailto:${email}?subject=CV request`} download={cvFile || undefined}><Download size={16}/>{cvFile ? 'Download CV' : 'Request CV'}</a>
}

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')
  useEffect(() => { document.documentElement.dataset.theme = theme; try { localStorage.setItem('theme', theme) } catch {} }, [theme])
  const light = theme === 'light'
  return <button onClick={() => setTheme(light ? 'dark' : 'light')} aria-label={`Switch to ${light ? 'dark' : 'light'} theme`} className="grid h-9 w-9 place-items-center rounded-full border border-line transition hover:border-accfg">{light ? <Moon size={16}/> : <Sun size={16}/>}</button>
}

export default function Nav() {
  const [open, setOpen] = useState(false), [active, setActive] = useState(''), [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-35% 0px -60% 0px' })
    ;['overview', ...links.map(l => l.toLowerCase())].forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    const onScroll = () => setScrolled(scrollY > 20); onScroll(); addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); removeEventListener('scroll', onScroll) }
  }, [])
  return <header className="fixed inset-x-0 top-3 z-50 px-3">
    <nav aria-label="Main" onKeyDown={e => e.key === 'Escape' && setOpen(false)}
      className={`relative mx-auto flex max-w-5xl items-center justify-between rounded-full border px-3 py-2 pl-5 backdrop-blur-xl transition-all ${scrolled || open ? 'border-line bg-ink/75 shadow-[0_10px_40px_-15px_rgb(0_0_0/.5)]' : 'border-transparent'}`}>
      <a href="#overview" className="flex items-center gap-2 font-medium tracking-tight"><img src={import.meta.env.BASE_URL + 'favicon-64.png'} alt="" width="28" height="28" className="h-7 w-7 rounded-full ring-2 ring-acc"/>Farooq Ahmed</a>
      <ul id="menu" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-[calc(100%+.5rem)] flex-col gap-1 rounded-3xl border border-line bg-ink/95 p-3 backdrop-blur-xl lg:static lg:flex lg:flex-row lg:border-0 lg:bg-transparent lg:p-0`}>
        {links.map(l => { const on = active === l.toLowerCase(); return <li key={l}><a href={'#' + l.toLowerCase()} onClick={() => setOpen(false)} aria-current={on ? 'location' : undefined}
          className={`block rounded-full px-4 py-2 text-sm transition ${on ? 'bg-bone/10 text-bone' : 'text-mute hover:text-bone'}`}>{l}</a></li> })}
        <li className="lg:hidden"><CvButton className="btn mt-2 w-full justify-center"/></li>
      </ul>
      <div className="flex items-center gap-2">
        <ThemeToggle/>
        <CvButton className="btn btn-acc hidden lg:inline-flex"/>
        <button className="grid h-9 w-9 place-items-center rounded-full border border-line lg:hidden" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X size={18}/> : <Menu size={18}/>}</button>
      </div>
    </nav>
  </header>
}
