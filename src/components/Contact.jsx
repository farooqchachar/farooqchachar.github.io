import { useState } from 'react'
import { ArrowUpRight, Copy, Check, Phone, Github, Linkedin } from 'lucide-react'
import { profile as p } from '../data/profile'
import { CvButton } from './Nav'
import { Reveal } from './Section'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = () => navigator.clipboard?.writeText(p.email).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800) })
  return <section id="contact" className="px-3 pb-3 pt-12">
    <Reveal className="relative overflow-hidden rounded-[2.5rem] border border-line bg-panel py-24 sm:py-32">
      <div className="grid-bg absolute inset-0"/><div className="glow -bottom-40 -right-20 h-[28rem] w-[28rem]"/>
      <div className="wrap relative">
        <p className="label"><span className="text-accfg">06</span> / Contact</p>
        <h2 className="mt-6 max-w-4xl font-display text-[clamp(3rem,7vw,6rem)] leading-[.95]">Have a challenging <em className="text-accfg">engineering problem?</em></h2>
        <p className="mt-6 max-w-xl text-lg text-mute">Let’s talk about building reliable systems, scaling products and solving complex technical challenges.</p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href={`mailto:${p.email}`} className="btn btn-acc !px-6 !py-3.5 !text-base">Email me <ArrowUpRight size={18}/></a>
          <button onClick={copy} className="btn !py-3.5">{copied ? <Check size={16} className="text-accfg"/> : <Copy size={16}/>}<span className="break-all">{copied ? 'Copied' : p.email}</span></button>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn" href={`tel:${p.tel}`}><Phone size={16}/>{p.phone}</a>
          {p.github && <a className="btn" href={p.github}><Github size={16}/>GitHub</a>}
          {p.linkedin && <a className="btn" href={p.linkedin}><Linkedin size={16}/>LinkedIn</a>}
          <CvButton/>
        </div>
      </div>
    </Reveal>
    <footer className="wrap flex flex-wrap justify-between gap-2 py-8 text-sm text-mute"><p>© {new Date().getFullYear()} {p.name}</p><p>{p.city}</p></footer>
  </section>
}
