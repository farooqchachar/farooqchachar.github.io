const v = n => `rgb(var(--${n}) / <alpha-value>)`
export default { content: ['./index.html','./src/**/*.{js,jsx}'], theme: { extend: {
  colors: { ink: v('ink'), panel: v('panel'), bone: v('bone'), mute: v('mute'), line: v('line'), acc: v('acc'), accfg: v('accfg'), onacc: v('onacc') },
  fontFamily: { display: ['"Instrument Serif"','Georgia','serif'], sans: ['Geist','system-ui','sans-serif'], mono: ['"Geist Mono"','ui-monospace','monospace'] },
  keyframes: { marquee: { to: { transform: 'translateX(-50%)' } }, spin: { to: { transform: 'rotate(360deg)' } } },
  animation: { marquee: 'marquee 40s linear infinite', 'spin-slow': 'spin 22s linear infinite' }
} } }
