import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, MapPin } from 'lucide-react'
import { profile, stats } from '../data/profile'
import { CvButton } from './Nav'

const up = (d = 0) => ({ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: .8, delay: d, ease: [.22, 1, .36, 1] } })
const stack = ['PHP','Laravel','Node.js','Python','Django','React','Vue.js','MySQL','AWS','Docker','Nginx','CI/CD','LLM APIs','RAG','Prompt Engineering','Microservices','REST APIs','System Design']

function Portrait() {
  const [ok, setOk] = useState(Boolean(profile.photo))
  return <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-[22rem]">
    <div className="glow -inset-8"/>
    {/* offset accent frame behind the photo */}
    <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-acc/60"/>
    <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-line bg-panel shadow-2xl">
      {ok
        ? <img src={import.meta.env.BASE_URL + profile.photo} alt={`Portrait of ${profile.name}`} onError={() => setOk(false)} width="900" height="900" className="h-full w-full object-cover object-[50%_35%] transition duration-700 hover:scale-[1.04]"/>
        : <div className="grid-bg grid h-full place-items-center bg-gradient-to-br from-panel to-ink" role="img" aria-label={profile.name}>
            <span className="font-display text-[9rem] italic leading-none text-accfg">FA</span></div>}
    </div>
    {/* floating "now building" badge, kept off the face */}
    <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl border border-line bg-ink/85 py-2.5 pl-2.5 pr-4 shadow-xl backdrop-blur-xl sm:-left-10">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-acc font-mono text-xs font-medium text-onacc">AI</span>
      <div><p className="label !text-[10px]">Now building</p><p className="text-sm font-medium">RozeeGPT · Naseeb Networks</p></div>
    </div>
    {/* rotating text badge */}
    <div className="absolute -right-6 -top-8 hidden h-28 w-28 sm:block" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slow"><defs><path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"/></defs>
        <text className="fill-bone font-mono text-[7.4px] uppercase"><textPath href="#c" textLength="236" lengthAdjust="spacing">Principal Engineer • Lahore • 14+ years •</textPath></text></svg>
      <span className="absolute inset-0 m-auto grid h-10 w-10 place-items-center rounded-full bg-acc text-onacc">✦</span>
    </div>
  </div>
}

export default function Hero() {
  return <section id="overview" className="relative overflow-hidden pt-32 lg:pt-40">
    <div className="grid-bg absolute inset-0 -z-10"/>
    <div className="glow -top-40 left-1/2 -z-10 h-[30rem] w-[30rem] -translate-x-1/2"/>
    <div className="wrap grid items-center gap-16 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <motion.div {...up()} className="flex flex-wrap gap-2">
          {profile.available && <span className="chip"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acc opacity-75"/><span className="relative inline-flex h-2 w-2 rounded-full bg-acc"/></span>Open to selected opportunities</span>}
          <span className="chip text-mute"><MapPin size={14}/>{profile.city}</span>
        </motion.div>
        <motion.h1 {...up(.1)} className="mt-8 font-display text-[clamp(3.2rem,8vw,6.5rem)] leading-[.95] tracking-tight">
          Engineering <em className="text-accfg">systems.</em><br/>Building <em className="text-accfg">products.</em><br/>Leading <em className="text-accfg">teams.</em>
        </motion.h1>
        <motion.p {...up(.2)} className="mt-8 max-w-xl text-lg text-mute">
          I’m <span className="text-bone">Farooq Ahmed</span>, a {profile.role} with 14+ years of experience. I build scalable digital platforms, architect backend systems and help engineering teams turn complex ideas into reliable products.
        </motion.p>
        <motion.div {...up(.3)} className="mt-10 flex flex-wrap gap-3">
          <a href="#work" className="btn btn-acc">Explore my work <ArrowDown size={16}/></a><CvButton/>
        </motion.div>
      </div>
      <motion.div {...up(.25)} className="lg:col-span-5"><Portrait/></motion.div>
    </div>

    <div className="wrap mt-20"><motion.dl {...up(.4)} className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
      {stats.map(([n, l]) => <div key={l} className="bg-ink p-6"><dt className="sr-only">{l}</dt><dd className="font-display text-5xl text-accfg">{n}</dd><p className="mt-1 text-sm text-mute">{l}</p></div>)}
    </motion.dl></div>

    <div className="mt-20 border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]" aria-label="Technologies I work with">
      <ul className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {[...stack, ...stack].map((s, i) => <li key={i} aria-hidden={i >= stack.length || undefined} className="flex items-center gap-10 whitespace-nowrap font-display text-3xl italic text-mute">{s}<span className="text-base not-italic text-accfg">✦</span></li>)}
      </ul>
    </div>
  </section>
}
