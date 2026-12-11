import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { team, journey, specs, engineering, tests, maps, impact, limits, future, budget, thanks } from './data.js'

const img = (n) => `/img/${n}.jpg`
const nav = [['/journey', 'Journey'], ['/engineering', 'Engineering'], ['/tests', 'Tests'], ['/results', 'Results'], ['/impact', 'Impact'], ['/team', 'Team']]

function ScrollTop() { const { pathname } = useLocation(); useEffect(() => window.scrollTo(0, 0), [pathname]); return null }

function Contours({ className = '' }) {
  const rings = Array.from({ length: 16 }, (_, i) => {
    const r = 30 + i * 26, pts = []
    for (let a = 0; a <= 360; a += 6) {
      const t = (a * Math.PI) / 180, w = 1 + 0.12 * Math.sin(3 * t + i * 0.4) + 0.07 * Math.cos(5 * t - i)
      pts.push(`${(600 + Math.cos(t) * r * 1.9 * w).toFixed(1)},${(260 + Math.sin(t) * r * w).toFixed(1)}`)
    }
    return 'M' + pts.join('L') + 'Z'
  })
  const col = ['#7fd3f7', '#5bc0a0', '#8ed081', '#f2c14e', '#f08a3c', '#e8731a']
  return (
    <svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <g className="drift">{rings.map((d, i) => <path key={i} d={d} className="contour" stroke={col[Math.min(5, Math.floor(((15 - i) / 16) * 6))]} strokeWidth={1.4} opacity={0.55} />)}</g>
    </svg>
  )
}

function Fig({ src, cap, tall }) {
  return <figure className="m-0"><img src={img(src)} alt={cap} loading="lazy" className={`w-full rounded-xl border border-black/10 bg-white object-contain ${tall ? 'max-h-[34rem]' : 'max-h-[26rem]'}`} /><figcaption className="mt-2 text-sm text-ink/70">{cap}</figcaption></figure>
}

function Blocks({ blocks, water }) {
  const accent = water ? 'text-sea' : 'text-moss-deep'
  return blocks.map((b, i) => {
    if (b.h) return <h3 key={i} className={`mt-10 text-2xl font-bold ${accent}`}>{b.h}</h3>
    if (b.p) return <p key={i} className="mt-4 max-w-[68ch] text-lg leading-relaxed">{b.p}</p>
    if (b.list) return <ul key={i} className="mt-4 max-w-[68ch] list-disc space-y-2 pl-6 text-lg leading-relaxed marker:text-orange">{b.list.map((x, j) => <li key={j}>{x}</li>)}</ul>
    if (b.fig) return <div key={i} className="mt-6 max-w-3xl"><Fig src={b.fig[0]} cap={b.fig[1]} /></div>
    if (b.figs) return <div key={i} className="mt-6 grid gap-4 md:grid-cols-3">{b.figs.map(([s, c]) => <Fig key={s} src={s} cap={c} />)}</div>
    if (b.facts) return <dl key={i} className={`mt-6 grid gap-px overflow-hidden rounded-xl border border-black/10 sm:grid-cols-2 ${water ? 'bg-sea/15' : 'bg-moss/15'}`}>{b.facts.map(([k, v]) => <div key={k} className="bg-white p-4"><dt className="text-sm text-ink/70">{k}</dt><dd className="font-display text-lg font-bold">{v}</dd></div>)}</dl>
    if (b.table) return <div key={i} className="mt-6 overflow-x-auto"><table className="w-full min-w-[34rem] border-collapse text-left"><thead><tr>{b.table[0].map((h, j) => <th key={j} className={`border-b-2 p-3 font-display ${water ? 'border-sea' : 'border-moss'}`}>{h}</th>)}</tr></thead><tbody>{b.table.slice(1).map((r, j) => <tr key={j} className="odd:bg-mist">{r.map((c, k) => <td key={k} className="p-3">{c}</td>)}</tr>)}</tbody></table></div>
    return null
  })
}

function Header() {
  const [open, setOpen] = useState(false)
  const loc = useLocation(); useEffect(() => setOpen(false), [loc.pathname])
  return (
    <header className="sticky top-0 z-30 border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link to="/" className="font-display text-2xl font-extrabold tracking-tight text-moss-deep">ANVESAK<span className="text-orange">.</span></Link>
        <button className="rounded-lg border border-black/20 px-3 py-1.5 md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
        <nav className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-1 border-b border-black/10 bg-white p-4 md:static md:flex md:flex-row md:border-0 md:p-0`}>
          {nav.map(([to, l]) => <NavLink key={to} to={to} className={({ isActive }) => `rounded-lg px-3 py-2 font-medium ${isActive ? 'bg-orange text-white' : 'hover:bg-mist'}`}>{l}</NavLink>)}
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="mt-24 bg-moss-deep text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div><p className="font-display text-2xl font-bold">ANVESAK</p><p className="mt-2 text-white/80">A USV system for bathymetry and terrain mapping. Final year project, Department of Mechanical and Aerospace Engineering, IOE Pulchowk Campus, Tribhuvan University.</p></div>
        <div><p className="font-display font-bold">Explore</p><ul className="mt-2 space-y-1">{nav.map(([to, l]) => <li key={to}><Link className="underline-offset-4 hover:underline" to={to}>{l}</Link></li>)}</ul></div>
        <div><p className="font-display font-bold">Built by</p><p className="mt-2 text-white/80">{team.join(', ')}</p><a className="mt-3 inline-block underline underline-offset-4" href="https://siddhantyadav.vercel.app" target="_blank" rel="noreferrer">siddhantyadav.vercel.app</a></div>
      </div>
    </footer>
  )
}

function PageHead({ title, sub, water, children }) {
  return (
    <section className={`${water ? 'bg-sea-deep' : 'bg-moss-deep'} relative overflow-hidden text-white`}>
      <Contours className="absolute inset-0 h-full w-full opacity-40" />
      <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-20">
        <h1 className="max-w-3xl text-4xl font-extrabold md:text-6xl">{title}</h1>
        {sub && <p className="mt-4 max-w-2xl text-lg text-white/85">{sub}</p>}
        {children}
      </div>
    </section>
  )
}
const Wrap = ({ children, className = '' }) => <div className={`mx-auto max-w-6xl px-5 ${className}`}>{children}</div>

function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-sea-deep text-white">
        <Contours className="absolute inset-0 h-full w-full" />
        <Wrap className="relative grid items-center gap-10 py-20 md:grid-cols-2 md:py-28">
          <div>
            <h1 className="text-5xl font-extrabold leading-[1.02] md:text-7xl">Mapping what the water hides.</h1>
            <p className="mt-6 max-w-xl text-lg text-white/85">ANVESAK is a low-cost unmanned boat built by four mechanical engineering students in Nepal. It carries a sonar and a LiDAR over rivers, lakes and reservoirs and brings back the shape of the bed and the banks.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/journey" className="rounded-lg bg-orange px-5 py-3 font-semibold text-white hover:bg-orange-deep">Read the story</Link>
              <Link to="/results" className="rounded-lg border border-white/50 px-5 py-3 font-semibold hover:bg-white/10">See the maps</Link>
            </div>
          </div>
          <img src={img('deploy')} alt="Team members carrying the yellow ANVESAK pontoons to the water" className="aspect-[4/3] w-full rounded-2xl border-4 border-white/20 object-cover" />
        </Wrap>
      </section>

      <Wrap className="mt-20 grid gap-10 md:grid-cols-5">
        <div className="md:col-span-3">
          <h2 className="text-3xl font-bold md:text-4xl">Why a boat that maps?</h2>
          <p className="mt-4 text-lg leading-relaxed">The Trishuli runs beside the Prithvi Highway, fast, deep and muddy. When a vehicle goes in after an accident or landslide, rescuers often search without knowing what the riverbed looks like, and some have lost their lives in training and rescue work. Traditional surveys are slow, costly and sometimes impossible in water like this.</p>
          <p className="mt-4 text-lg leading-relaxed">So the team set out to build something Nepal could make and afford: a stable floating platform that takes depth readings along a planned path, locates every reading by GPS and turns the data into maps.</p>
        </div>
        <aside className="rounded-2xl bg-sea-mist p-6 md:col-span-2">
          <h3 className="font-display text-xl font-bold text-sea">The vehicle</h3>
          <dl className="mt-3 divide-y divide-sea/15">{specs.map(([k, v]) => <div key={k} className="py-2"><dt className="text-sm text-ink/70">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
        </aside>
      </Wrap>

      <Wrap className="mt-20">
        <h2 className="text-3xl font-bold md:text-4xl">What it has mapped</h2>
        <p className="mt-3 max-w-2xl text-lg">From a pool with known depths, to a reservoir 65 m deep, to three of Nepal’s better-known waters.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">{maps.slice(0, 3).map(([s, t, d]) => <Link key={s} to="/results" className="group overflow-hidden rounded-xl border border-black/10"><img src={img(s)} alt={t} loading="lazy" className="aspect-video w-full object-cover" /><div className="p-4"><p className="font-display text-lg font-bold text-sea">{t}</p><p className="text-ink/70">{d}</p></div></Link>)}</div>
      </Wrap>

      <Wrap className="mt-20">
        <h2 className="text-3xl font-bold md:text-4xl">Where to go next</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[['/journey', 'The journey', 'Ten chapters, from the problem to the APF field campaign.', 'bg-orange/10'], ['/engineering', 'The engineering', 'Hull, sensing, control and data pipeline.', 'bg-moss/10'], ['/tests', 'The tests', 'Three lab tests and four field sites.', 'bg-sea/10']].map(([to, t, d, c]) => <Link key={to} to={to} className={`${c} rounded-2xl p-6 hover:shadow-lg`}><h3 className="text-2xl font-bold">{t}</h3><p className="mt-2">{d}</p></Link>)}
        </div>
      </Wrap>
    </>
  )
}

function Journey() {
  return (
    <>
      <PageHead title="The journey" sub="From a gap in Nepal’s water data to a boat on the Trishuli." />
      <Wrap className="mt-12"><ol className="relative max-w-3xl border-l-4 border-orange/40 pl-8">
        {journey.map(([t, d], i) => <li key={t} className="relative pb-10"><span className="absolute -left-[2.65rem] top-1 h-4 w-4 rounded-full border-4 border-white bg-orange" /><h2 className="text-2xl font-bold text-moss-deep">{t}</h2><p className="mt-2 text-lg leading-relaxed">{d}</p>{i === 6 && <div className="mt-4"><Fig src="kuletest" cap="At Kulekhani Reservoir" /></div>}{i === 8 && <div className="mt-4 grid gap-4 sm:grid-cols-2"><Fig src="poster" cap="Poster at NAST Day" /><Fig src="ku" cap="Kathmandu University" /></div>}</li>)}
      </ol></Wrap>
    </>
  )
}

function Index({ title, sub, items, base, water }) {
  return (
    <>
      <PageHead title={title} sub={sub} water={water} />
      <Wrap className="mt-12 grid gap-6 md:grid-cols-2">
        {items.map((e) => <Link key={e.id} to={`${base}/${e.id}`} className="group overflow-hidden rounded-2xl border border-black/10 hover:shadow-lg"><img src={img(e.cover)} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" /><div className="p-5"><p className={`text-sm font-semibold ${e.water ? 'text-sea' : 'text-moss'}`}>{e.tag || 'Subsystem'}</p><h2 className="text-2xl font-bold">{e.title}</h2><p className="mt-1 text-ink/80">{e.blurb}</p></div></Link>)}
      </Wrap>
    </>
  )
}

function Detail({ list, base, label }) {
  const { id } = useParams(); const i = list.findIndex((e) => e.id === id); const e = list[i]
  if (!e) return <Wrap className="py-24"><p>Page not found. <Link className="underline" to={base}>Back to {label}</Link></p></Wrap>
  const prev = list[i - 1], next = list[i + 1]
  return (
    <>
      <PageHead title={e.title} sub={e.blurb} water={e.water}><Link to={base} className="mt-6 inline-block underline underline-offset-4">All {label}</Link></PageHead>
      <Wrap className="mt-8 pb-4"><Blocks blocks={e.blocks} water={e.water} />
        <div className="mt-14 flex justify-between gap-4 border-t border-black/10 pt-6">{prev ? <Link className="font-semibold text-moss-deep" to={`${base}/${prev.id}`}>Previous: {prev.title}</Link> : <span />}{next && <Link className="text-right font-semibold text-moss-deep" to={`${base}/${next.id}`}>Next: {next.title}</Link>}</div>
      </Wrap>
    </>
  )
}

function Results() {
  return (
    <>
      <PageHead water title="Results" sub="Maps from seven bodies of water, and a few numbers worth remembering." />
      <Wrap className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-sea/15 sm:grid-cols-2 lg:grid-cols-4">
        {[['>99%', 'sonar accuracy in pool, ±4 mm'], ['≈ 65 m', 'deepest reading, Kulekhani dam zone'], ['3.7 million', 'LiDAR points fused with sonar'], ['NPR 1,62,290', 'total effective cost']].map(([a, b]) => <div key={a} className="bg-white p-6"><p className="font-display text-3xl font-extrabold text-sea">{a}</p><p className="mt-1">{b}</p></div>)}
      </Wrap>
      <Wrap className="mt-14"><h2 className="text-3xl font-bold">Bathymetry gallery</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">{maps.map(([s, t, d]) => <Fig key={s} src={s} cap={`${t}: ${d}`} />)}</div>
      </Wrap>
      <Wrap className="mt-14 max-w-3xl"><h2 className="text-3xl font-bold">Checked, not just drawn</h2>
        <p className="mt-4 text-lg leading-relaxed">Maps are easy to make look convincing. ANVESAK’s were checked three ways: against known depths in a pool, against waypoints it was told to follow, and against cross-sections from the NEA’s 2025 Kulekhani survey.</p>
        <Link to="/tests/kulekhani" className="mt-4 inline-block font-semibold text-sea underline underline-offset-4">See the Kulekhani comparison</Link>
      </Wrap>
    </>
  )
}

function Impact() {
  const total = budget.reduce((s, [, v]) => s + v, 0)
  return (
    <>
      <PageHead title="Impact and what’s next" sub="Where a low-cost mapping boat can help, where this one falls short, and how to fix that." />
      <Wrap className="mt-12"><h2 className="text-3xl font-bold">Applications</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">{impact.map(([t, d]) => <div key={t} className="rounded-xl bg-mist p-5"><h3 className="text-xl font-bold text-moss-deep">{t}</h3><p className="mt-1">{d}</p></div>)}</div>
      </Wrap>
      <Wrap className="mt-14 grid gap-10 md:grid-cols-2">
        <div><h2 className="text-3xl font-bold">Honest limitations</h2><ul className="mt-4 list-disc space-y-2 pl-6 text-lg marker:text-orange">{limits.map((l) => <li key={l}>{l}</li>)}</ul></div>
        <div><h2 className="text-3xl font-bold">Next version</h2><ul className="mt-4 list-disc space-y-2 pl-6 text-lg marker:text-moss">{future.map((l) => <li key={l}>{l}</li>)}</ul></div>
      </Wrap>
      <Wrap className="mt-14 max-w-3xl"><h2 className="text-3xl font-bold">Cost</h2>
        <p className="mt-3 text-lg">The two priciest parts, the sonar and the LiDAR, were donated and lent. Even counting them, the lesson stands: useful survey tools can come from open hardware and local fabrication.</p>
        <table className="mt-5 w-full text-left"><tbody>{budget.map(([k, v]) => <tr key={k} className="border-b border-black/10"><td className="py-2">{k}</td><td className="py-2 text-right tabular-nums">NPR {v.toLocaleString('en-IN')}</td></tr>)}<tr className="font-bold"><td className="py-3">Sum of rows</td><td className="py-3 text-right tabular-nums">NPR {total.toLocaleString('en-IN')}</td></tr></tbody></table>
        <p className="mt-2 text-sm text-ink/70">The report states a total of NPR 1,62,290, but its line items add up to NPR 1,62,950. Rows are shown as printed, so check the original before quoting a total.</p>
      </Wrap>
    </>
  )
}

function Team() {
  return (
    <>
      <PageHead title="The team" sub="Four mechanical engineering students, class of 2026, IOE Pulchowk Campus." />
      <Wrap className="mt-12 grid gap-10 md:grid-cols-2"><div><h2 className="text-3xl font-bold">Built by</h2><ul className="mt-4 space-y-1 text-xl">{team.map((t) => <li key={t}>{t}</li>)}</ul><div className="mt-6"><Fig src="ku" cap="The team at Kathmandu University" /></div></div>
        <div><h2 className="text-3xl font-bold">With thanks to</h2><ul className="mt-4 list-disc space-y-2 pl-6 text-lg marker:text-orange">{thanks.map((t) => <li key={t}>{t}</li>)}</ul></div></Wrap>
    </>
  )
}

export default function App() {
  return (
    <>
      <ScrollTop /><Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/engineering" element={<Index title="Engineering" sub="How ANVESAK was designed, built and made to work." items={engineering} base="/engineering" />} />
          <Route path="/engineering/:id" element={<Detail list={engineering} base="/engineering" label="engineering pages" />} />
          <Route path="/tests" element={<Index title="Tests" sub="Three lab tests and four field sites, in the order the team trusted them." items={tests} base="/tests" water />} />
          <Route path="/tests/:id" element={<Detail list={tests} base="/tests" label="tests" />} />
          <Route path="/results" element={<Results />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/team" element={<Team />} />
          <Route path="*" element={<Wrap className="py-24"><p>Page not found. <Link className="underline" to="/">Home</Link></p></Wrap>} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
