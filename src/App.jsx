import { useState } from 'react'
import { ArrowRight, Menu, Search, ShoppingBag, X, Layers, Droplets, ScanLine } from 'lucide-react'
import Hero from './components/Hero'
import Products, { products, useCart } from './components/Products'
import { CartDrawer, ProductSizeModal, Overlay } from './components/Modal'
import BusinessModel from './components/BusinessModel'
import Impact from './components/Impact'
import { formatPrice } from './prices'

const navigation = [['Shop', 'shop'], ['The Problem', 'difficulty'], ['Built For', 'built-for'], ['The Tech', 'innovation'], ['Business & Impact', 'business']]
const challenges = [
  ['fabric', 'Fast-fashion churn', 'Cheap tees twist, fade and lose their collar shape after just 5–8 washes. You end up buying the same basics again.'],
  ['movement', 'Indian climate mismatch', 'Heavy streetwear traps sweat in 40°C heat. Thin cotton loses its shape and shows every monsoon splash.'],
  ['rack', 'Wardrobe bloat', 'Separate outfits for college, work, the gym, travel and nights out eat into your budget and fill your wardrobe.'],
]
const personas = [
  ['Students', 'Affordable oversized fits with breathable, anti-odour cotton for long days on campus.', '01', '03'],
  ['Runners & Gym-Goers', 'Pair a breathable Aero-Cotton™ tee with moisture-wicking, four-way stretch joggers from our training set.', '05', '04'],
  ['Daily Workers & Commuters', 'Wrinkle-resistant fabric and a stain-repellent finish keep you looking sharp through a commute and a 12-hour shift.', '01', '07'],
  ['Elderly & Comfort-First Wearers', 'Ultra-soft tagless seams, relaxed cuts and easy-care fabrics give you room to move without restriction.', '04', '02'],
  ['Athletes & Travelers', 'Pack two outfits instead of five. Layer for changing climates and convert your zip-off utility cargos on warmer days.', '06', '03'],
]
const pillars = [
  [Layers, 'Aero-Cotton™ Dual-Weave', 'A structured 260 GSM exterior gives our tees a heavyweight drape. A breathable micro-mesh interior lets heat escape.'],
  [Droplets, 'Nano-Shield Finish', 'Repels coffee spills, sweat patches and light monsoon splashes for up to 50 washes.'],
  [ScanLine, 'No-Sag Collars & Modular Utility', 'Triple-stitched rib collars keep their shape. Magnetic and zip-off pockets on cargos and jackets adapt to what you carry.'],
]

function Wordmark() {
  return <a className="wordmark" href="#top" aria-label="RAWFORM home">RAWFORM<sup>®</sup></a>
}

function Navbar({ count, openCart, search }) {
  const [menu, setMenu] = useState(false)
  return <header className="navbar" onKeyDown={e => e.key === 'Escape' && setMenu(false)}>
    <Wordmark/>
    <nav id="main-nav" className={menu ? 'visible' : ''}>{navigation.map(([name, id]) =>
      <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{name}</a>)}</nav>
    <div className="nav-actions">
      <button aria-label="Search" onClick={() => { setMenu(false); search() }}><Search size={21}/></button>
      <button className="cart-btn" aria-label={`Bag (${count})`} onClick={() => { setMenu(false); openCart() }}><ShoppingBag size={21}/><b>{count}</b></button>
      <button className="menu-btn" aria-controls="main-nav" aria-expanded={menu} aria-label="Toggle navigation" onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
    </div>
  </header>
}

function SearchPanel({ view, close }) {
  const [query, setQuery] = useState('')
  const matches = products.filter(p => `${p.name} ${p.category} ${p.gsm} GSM ${p.description}`.toLowerCase().includes(query.trim().toLowerCase()))
  return <Overlay title="Search" close={close}>
    <input autoFocus type="search" placeholder="Search Drop 01" aria-label="Search products" value={query} onChange={e => setQuery(e.target.value)}/>
    {!matches.length && <p>No matches. Try “tee” or “hoodie”.</p>}
    {matches.map(p => <button key={p.id} className="match" onClick={() => view(p)}><img src={p.img} alt=""/>{p.name}<b>{formatPrice(p.price)}</b></button>)}
  </Overlay>
}

function Editorial({ tech = false }) {
  return <section className="section" id={tech ? 'innovation' : 'difficulty'}>
    <div className="section-label">{tech ? '03 / The Tech' : '01 / The Problem'}</div>
    <h2>{tech ? 'The Innovative Solution' : 'The Real Difficulty With Clothes'}</h2>
    <div className="grid three">{(tech ? pillars : challenges).map(([Visual,title,text]) =>
      <article className={tech ? 'pillar' : 'note'} key={title}>
        {tech ? <Visual size={34}/> : <img src={`/${Visual}.webp`} loading="lazy" alt=""/>}
        <h3>{title}</h3><p>{text}</p>
      </article>)}</div>
  </section>
}

function BuiltFor({ view }) {
  const [active, setActive] = useState(0)
  const [,copy,...ids] = personas[active]
  return <section className="section slate" id="built-for"><div className="section-label">02 / Target users</div><h2>Built for real life</h2>
    <div className="persona"><div className="persona-list">{personas.map(([name],i) => <button key={name} aria-pressed={active === i} onClick={() => setActive(i)}><small>0{i+1}</small>{name}<ArrowRight size={16}/></button>)}</div>
      <article aria-live="polite"><p>{copy}</p><div className="outfit">{ids.map(id => {
        const p = products.find(item => item.id === id)
        return <button key={id} onClick={() => view(p)}><img src={p.img} alt="" loading="lazy"/>{p.name} ↗</button>
      })}</div></article></div>
  </section>
}

function Footer() {
  const [status, setStatus] = useState('')
  const supportNumber = (import.meta.env.VITE_WHATSAPP_SUPPORT_NUMBER || '').replace(/\D/g, '')
  const supportUrl = `https://wa.me/${supportNumber}?text=${encodeURIComponent('Hi RAWFORM, I need help with my order.')}`
  function subscribe(e) {
    e.preventDefault()
    try {
      localStorage.setItem('rawform-newsletter', e.currentTarget.email.value.trim())
      setStatus('You’re on the list for the next drop.')
    } catch { setStatus('Could not save your signup. Please try again.') }
  }
  return <footer><div><Wordmark/><p>Heavyweight Streetwear. Built to Outlast.</p></div>
    <div>{navigation.map(([name,id]) => <a key={id} href={`#${id}`}>{name}</a>)}</div>
    <div><a href="#impact">Impact calculator</a><a href="https://instagram.com/rawform.in">@rawform.in</a><a href={supportUrl}>WhatsApp support ↗</a></div>
    <form onSubmit={subscribe}><label htmlFor="email">Newsletter / Get drop alerts</label><div><input id="email" name="email" type="email" placeholder="Email address" required/><button aria-label="Subscribe"><ArrowRight/></button></div><p role="status">{status}</p></form>
  </footer>
}

export default function App() {
  const bag = useCart()
  const [selected, view] = useState(null)
  const close = () => view(null)
  return <>
    <Navbar count={bag.count} openCart={bag.openCart} search={() => view('search')}/>
    <main><Hero/><Editorial/><BuiltFor view={view}/><Editorial tech/>
      <Products view={view} onAdd={bag.onAdd}/><BusinessModel/><Impact/>
    </main>
    {selected === 'search' ? <SearchPanel view={view} close={close}/> : selected && <ProductSizeModal product={selected} onClose={close} onAdd={bag.onAdd}/>}
    {bag.open && <CartDrawer {...bag}/>}
    <Footer/>
  </>
}
