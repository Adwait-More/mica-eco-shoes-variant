import { useState } from 'react'
import { ArrowUpRight, Menu, ShoppingBag } from 'lucide-react'
import Hero, { Transmission, Reminder } from './components/Hero'
import Products, { useCart, asset } from './components/Products'
import { CartDrawer, ProductSizeModal, Overlay } from './components/Modal'

const links = [['Shop the drop','shop'], ['Next transmission','transmission'], ['The campaign','campaign']]

function Wordmark() {
  return <a href="#top" className="wordmark" aria-label="Nocturn home">Nocturn<sup>®</sup></a>
}

export default function App() {
  const bag = useCart()
  const [panel, setPanel] = useState(null)
  const close = () => setPanel(null)
  const join = () => setPanel('reminder')
  return <div id="top">
    <div className="announcement label">Independent streetwear. Limited by design.</div>
    <header><Wordmark/>
      <div className="actions">
        <button aria-label={`Shopping bag (${bag.count})`} onClick={bag.openCart}><ShoppingBag size={22} strokeWidth={1.6}/>{String(bag.count).padStart(2,'0')}</button>
        <button aria-label="Open menu" onClick={() => setPanel('menu')}><Menu size={26}/></button>
      </div>
    </header>
    <main>
      <Hero join={join}/>
      <Transmission join={join}/>
      <Products view={setPanel}/>
      <section id="campaign" className="chapter">
        <small>02 / The campaign</small>
        <h2>No curfew<span>.</span></h2>
        <p>The city’s quieter. We’re not.</p>
        <small>Afterhours / Campaign 010 / London</small>
        <a className="campaign-shot" href="#shop"><img loading="lazy" src={asset('campaign')} alt="Two models wearing the Afterhours collection in London"/><h3>The night<br/>belongs to us.</h3><ArrowUpRight/></a>
      </section>
    </main>
    <footer><Wordmark/><a className="text-link" href="#top">Back to top <ArrowUpRight/></a></footer>
    {panel === 'menu' && <Overlay title="Menu" drawer close={close}><nav>{links.map(([text,id]) => <a key={id} href={`#${id}`} onClick={close}>{text}<ArrowUpRight/></a>)}</nav></Overlay>}
    {panel === 'reminder' && <Reminder close={close}/>}
    {panel?.id && <ProductSizeModal product={panel} onAdd={bag.onAdd} onClose={close}/>}
    {bag.open && <CartDrawer {...bag}/>}
  </div>
}
