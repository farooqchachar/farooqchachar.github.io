import { motion } from 'framer-motion'

export const Reveal = ({ children, delay = 0, className, as = 'div' }) => {
  const M = motion[as]
  return <M className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .6, delay, ease: [.22, 1, .36, 1] }}>{children}</M>
}

// Card whose glow follows the cursor (see .card::before in index.css)
export const Card = ({ as: T = 'div', className = '', children, ...rest }) =>
  <T {...rest} className={`card ${className}`} onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`) }}>{children}</T>

// title: plain text with *words* rendered in italic accent serif
export const Title = ({ text, className = '' }) => <h2 className={`font-display text-5xl leading-[1.05] sm:text-6xl ${className}`}>
  {text.split(/(\*[^*]+\*)/).map((s, i) => s.startsWith('*') ? <em key={i} className="text-accfg">{s.slice(1, -1)}</em> : s)}
</h2>

export default function Section({ id, num, label, title, intro, children }) {
  return <section id={id} className="py-24 lg:py-32"><div className="wrap">
    <Reveal className="grid gap-6 lg:grid-cols-12">
      <p className="label lg:col-span-3 lg:pt-4"><span className="text-accfg">{num}</span> / {label}</p>
      <div className="lg:col-span-9"><Title text={title}/>{intro && <p className="mt-5 max-w-2xl text-lg text-mute">{intro}</p>}</div>
    </Reveal>
    <div className="mt-14">{children}</div>
  </div></section>
}
