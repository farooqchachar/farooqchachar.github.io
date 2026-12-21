import { MotionConfig } from 'framer-motion'
import { Layers, Server, ShieldCheck, FlaskConical, Users, Sparkles, Award } from 'lucide-react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Section, { Card, Reveal } from './components/Section'
import Work from './components/Work'
import Contact from './components/Contact'
import { experience } from './data/experience'
import { skills, principles, practices } from './data/skills'

const icons = [Layers, Server, ShieldCheck, FlaskConical, Users, Sparkles]
const year = s => s.match(/\d{4}/)?.[0]

export default function App() {
  return <MotionConfig reducedMotion="user">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-acc focus:px-4 focus:py-2 focus:text-onacc">Skip to content</a>
    <Nav/>
    <main id="main">
      <Hero/>

      <Section id="about" num="01" label="Philosophy" title="I care about the *whole lifecycle*" intro="How a system is designed, tested, released, secured and handed on.">
        <div className="grid gap-4 md:grid-cols-6">
          {principles.map(([k, v], i) => { const I = icons[i]; return <Reveal key={k} delay={(i % 3) * .06} className={`md:col-span-3 ${['lg:col-span-4', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2', 'md:col-span-6 lg:col-span-6'][i]}`}>
            <Card className={`h-full p-7 ${i === 0 ? 'bg-gradient-to-br from-acc/10 to-panel' : ''}`}>
              <span className="grid h-11 w-11 place-items-center rounded-2xl border border-line text-accfg"><I size={20}/></span>
              <h3 className="mt-6 font-display text-3xl">{k}</h3><p className="mt-2 text-mute">{v}</p>
              <span className="absolute right-6 top-6 font-mono text-xs text-mute">0{i + 1}</span>
            </Card></Reveal> })}
        </div>
      </Section>

      <Work/>

      <Section id="experience" num="03" label="Experience" title="From *Associate* to *Principal*" intro="Fourteen years in Lahore, from shipping features to setting technical direction.">
        <ol className="relative">
          <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-2 w-px bg-gradient-to-b from-acc via-line to-transparent md:left-[calc(25%+7px)]"/>
          {experience.map(([co, title, period, focus], i) => <Reveal as="li" key={co} className="relative grid gap-3 pb-14 pl-10 md:grid-cols-4 md:pl-0">
            <div className="md:pr-10 md:text-right"><p className="font-display text-4xl text-accfg">{year(period)}</p><p className="text-sm text-mute">{period}</p></div>
            <span aria-hidden="true" className={`absolute left-0 top-3 h-[15px] w-[15px] rounded-full border-2 border-ink md:left-[25%] ${i ? 'bg-line' : 'bg-acc shadow-[0_0_0_6px_rgb(var(--acc)/.2)]'}`}/>
            <Card className="p-6 md:col-span-3 md:ml-10">
              <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="font-display text-3xl">{title}</h3>{!i && <span className="rounded-full bg-acc px-2.5 py-0.5 font-mono text-[11px] text-onacc">NOW</span>}</div>
              <p className="mt-1 font-medium text-accfg">{co}</p><p className="mt-3 text-mute">{focus}</p>
            </Card>
          </Reveal>)}
        </ol>
      </Section>

      <Section id="expertise" num="04" label="Expertise" title="The *toolkit*">
        <div className="grid gap-4 md:grid-cols-2">
          {Object.entries(skills).map(([k, v], i) => <Reveal key={k} delay={(i % 2) * .06} className={i === 4 ? 'md:col-span-2' : ''}><Card className="h-full p-7">
            <h3 className="label">{k}</h3>
            <ul className="mt-5 flex flex-wrap gap-2">{v.split(', ').map(s => <li key={s} className="rounded-full border border-line bg-ink/60 px-3.5 py-1.5 text-sm transition hover:border-acc hover:bg-acc hover:text-onacc">{s}</li>)}</ul>
          </Card></Reveal>)}
        </div>
      </Section>

      <Section id="leadership" num="05" label="Leadership" title="Beyond the *code*" intro="Implementation is one part of the job. These are the practices around it.">
        <div className="grid gap-4 lg:grid-cols-3">
          <Reveal className="lg:col-span-2"><Card className="h-full p-3">
            <ul className="grid sm:grid-cols-2">{practices.map((p, i) => <li key={p} className="flex items-baseline gap-4 rounded-2xl px-4 py-4 transition hover:bg-ink/60"><span className="font-mono text-xs text-accfg">{String(i + 1).padStart(2, '0')}</span><span className="font-display text-2xl">{p}</span></li>)}</ul>
          </Card></Reveal>
          <Reveal delay={.1}><Card className="flex h-full flex-col bg-gradient-to-br from-acc/10 to-panel p-7">
            <span className="grid h-20 w-20 place-items-center rounded-full border-4 border-double border-mute bg-gradient-to-br from-[#f4f5f6] to-[#8e969b] text-ink"><Award size={30}/></span>
            <p className="label mt-6">Education and recognition</p>
            <h3 className="mt-2 font-display text-3xl">University Silver Medalist, BS(CS)</h3>
            <p className="mt-2 text-mute">BS Computer Science, The Islamia University of Bahawalpur · 2007–2011</p>
            <p className="mt-auto pt-6 text-sm text-mute">Languages: Urdu (full professional), English (professional working), Saraiki (native or bilingual).</p>
          </Card></Reveal>
        </div>
      </Section>

      <Contact/>
    </main>
  </MotionConfig>
}
