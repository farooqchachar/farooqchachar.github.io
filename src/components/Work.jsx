import { ArrowUpRight, Check } from 'lucide-react'
import { featured, projects, earlier } from '../data/projects'
import Section, { Card, Reveal } from './Section'

const src = p => import.meta.env.BASE_URL + p
const Ext = ({ href, children }) => <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-accfg hover:underline">{children}<ArrowUpRight size={15}/></a>
const Tags = ({ tags }) => <ul className="flex flex-wrap gap-1.5">{tags.map(t => <li key={t} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-mute">{t}</li>)}</ul>

// Browser-style frame around the project image; generated cover when there is none
function Cover({ name, image, url, fit }) {
  return <div className="overflow-hidden rounded-2xl border border-line bg-ink">
    <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
      {[0, 1, 2].map(i => <span key={i} className="h-2 w-2 rounded-full bg-line"/>)}
      <span className="ml-2 truncate font-mono text-[10px] text-mute">{url ? url.replace(/^https?:\/\/(www\.)?|\/$/g, '') : name.toLowerCase().replace(/\s/g, '') + '.app'}</span>
    </div>
    <div className="relative aspect-[16/9] overflow-hidden">
      {image
        ? <img src={src(image)} alt={`${name} preview`} loading="lazy" className={`h-full w-full transition duration-700 group-hover:scale-105 ${fit === 'contain' ? 'bg-white object-contain p-8' : 'object-cover'}`}/>
        : <div className="grid-bg grid h-full place-items-center bg-gradient-to-br from-acc/15 via-panel to-ink"><span className="font-display text-4xl italic">{name}</span></div>}
    </div>
  </div>
}

export default function Work() {
  return <Section id="work" num="02" label="Selected work" title="Products I’ve *architected* and shipped" intro="From AI assistants to payments and ticketing at national scale.">
    <Reveal><Card className="group grid gap-8 p-5 sm:p-8 lg:grid-cols-2 lg:p-10">
      <div className="flex flex-col">
        <p className="label"><span className="text-accfg">●</span> Featured · Current</p>
        <h3 className="mt-4 font-display text-5xl">{featured.name}</h3>
        <p className="mt-4 text-mute">{featured.text}</p>
        <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">{featured.work.map(w => <li key={w} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-accfg"/>{w}</li>)}</ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8"><Tags tags={featured.tags}/><Ext href={featured.url}>Visit RozeeGPT</Ext></div>
      </div>
      <div className="flex flex-col gap-4">
        <Cover {...featured}/>
        <figure className="rounded-2xl border border-line bg-ink p-4">
          <ol className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px]">
            {['Question','Retrieval','LLM','Guardrails','Answer'].map((s, i) => <li key={s} className="flex items-center gap-2">{i > 0 && <span className="text-accfg">→</span>}<span className={`rounded-full border px-2.5 py-1 ${i === 3 ? 'border-acc bg-acc text-onacc' : 'border-line'}`}>{s}</span></li>)}
          </ol>
          <figcaption className="mt-3 text-center text-xs text-mute">Simplified guarded RAG flow</figcaption>
        </figure>
      </div>
    </Card></Reveal>

    <div className="mt-6 grid gap-6 md:grid-cols-2">
      {projects.map((p, i) => <Reveal key={p.name} delay={(i % 2) * .08}><Card as="article" className="group flex h-full flex-col p-4 sm:p-5">
        <Cover {...p}/>
        <div className="flex flex-1 flex-col px-1 pt-5">
          <div className="flex items-start justify-between gap-4"><h3 className="font-display text-3xl">{p.name}</h3>{p.url && <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Visit ${p.name}`} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line transition group-hover:rotate-45 group-hover:border-acc group-hover:bg-acc group-hover:text-onacc"><ArrowUpRight size={16}/></a>}</div>
          <p className="mt-2 text-mute">{p.text}</p>
          <details className="mt-3 text-sm"><summary className="cursor-pointer text-bone/80 hover:text-accfg">My contribution</summary><p className="mt-2 text-mute">{p.role}</p></details>
          <div className="mt-auto pt-5"><Tags tags={p.tags}/></div>
        </div>
      </Card></Reveal>)}
    </div>

    <Reveal className="mt-20">
      <h3 className="label">Earlier projects · 2012–2015</h3>
      <ul className="mt-6 border-t border-line">{earlier.map(([name, url, text]) => <li key={name} className="group grid gap-1 border-b border-line py-5 transition-colors hover:bg-panel/60 sm:grid-cols-12 sm:items-center sm:px-3">
        <h4 className="font-display text-2xl sm:col-span-4">{name}</h4><p className="text-mute sm:col-span-6">{text}</p>
        <p className="sm:col-span-2 sm:text-right">{url && <Ext href={url}>Visit</Ext>}</p>
      </li>)}</ul>
    </Reveal>
  </Section>
}
