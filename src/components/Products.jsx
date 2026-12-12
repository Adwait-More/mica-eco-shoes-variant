import { useEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import { formatPrice, prices, totals } from '../prices'

const categories = {
  'Oversized Tees': ['tee', 'Aero-Cotton™ dual-weave jersey, dropped shoulders and a triple-stitched rib collar.'],
  'Heavy Hoodies': ['layer', 'Brushed cotton fleece with a double-layer hood and roomy sleeves.'],
  'Utility Cargos': ['layer', 'Nano-Shield cotton twill, adjustable waist and zip-off utility pockets.'],
  'Co-ords': ['set', 'Soft cotton stretch knit, tagless seams and four-way stretch joggers.'],
}
const sizes = ['S', 'M', 'L', 'XL']
function garment(id, name, category, price, gsm) {
  const [group, description] = categories[category]
  return { id, name, category, price, gsm, group, description, sizes, img: `/${id}.webp` }
}

export const products = [
  garment('01', 'Chalk Box Tee', 'Oversized Tees', prices.oversizedTee, 260),
  garment('02', 'Ash Loop Hoodie', 'Heavy Hoodies', prices.heavyweightHoodie, 400),
  garment('03', 'Field Utility Cargos', 'Utility Cargos', prices.utilityCargos, 320),
  garment('04', 'Cloud Co-ord', 'Co-ords', prices.adaptiveCoords, 300),
  garment('05', 'Ink Heavy Tee', 'Oversized Tees', prices.oversizedTeePremium, 300),
  garment('06', 'Night Shift Hoodie', 'Heavy Hoodies', prices.heavyweightHoodie, 400),
  garment('07', 'Sand Transit Cargos', 'Utility Cargos', prices.utilityCargos, 320),
  garment('08', 'Indigo Track Co-ord', 'Co-ords', prices.adaptiveCoords, 340),
]

const bagKey = 'rawform-cart'

function readBag() {
  try {
    return JSON.parse(localStorage.getItem(bagKey) || '[]').flatMap(({ id, size, quantity }) => {
      const product = products.find(item => item.id === id)
      return product?.sizes.includes(size) && Number.isSafeInteger(quantity) && quantity > 0
        ? [{ ...product, size, quantity }] : []
    })
  } catch { return [] }
}

export function useCart() {
  const [cart, setCart] = useState(readBag)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    try {
      localStorage.setItem(bagKey, JSON.stringify(cart.map(({ id, size, quantity }) => ({ id, size, quantity }))))
    } catch { /* Shopping remains available in memory. */ }
  }, [cart])

  function update(product, size, quantity) {
    setCart(items => {
      const matches = item => item.id === product.id && item.size === size
      if (quantity === 0) return items.filter(item => !matches(item))
      if (!items.some(matches)) return [...items, { ...product, size, quantity: 1 }]
      return items.map(item => matches(item) ? { ...item, quantity: quantity ?? item.quantity + 1 } : item)
    })
  }

  return {
    cart, open, clear: () => setCart([]), count: cart.reduce((sum, item) => sum + item.quantity, 0),
    openCart: () => setOpen(true), onClose: () => setOpen(false),
    onChange: (item, quantity) => update(item, item.size, quantity),
    onAdd: (product, size) => { update(product, size); setOpen(true) },
  }
}

export default function Products({ onAdd, view }) {
  const [filter, setFilter] = useState('All')
  const visible = products.filter(item => filter === 'All' || item.category === filter)
  return <section id="shop" className="section rf-catalog">
    <div className="section-label">Collection</div><h2>Shop Drop 01</h2>
    <div className="filters" role="group" aria-label="Filter collection">
      {['All', ...Object.keys(categories)].map(name =>
        <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>)}
    </div>
    <div className="rf-grid">
      {visible.map(product => <article key={product.id}>
        <div className="rf-image">
          <button onClick={() => view(product)} aria-label={`View ${product.name}`}>
            <img src={product.img} alt={product.name} loading="lazy"/>
          </button>
          <div className="rf-sizes">
            {product.sizes.map(size => <button key={size} aria-label={`Add ${product.name}, size ${size} to bag`}
              onClick={() => onAdd(product, size)}>{size}</button>)}
          </div>
        </div>
        <small>{product.gsm} GSM</small>
        <div className="rf-info"><h3>{product.name}</h3><span>{formatPrice(product.price)}</span></div>
        <button className="rf-quick" onClick={() => view(product)}>Quick view <Plus size={18}/></button>
      </article>)}
    </div>
    <Uniform onAdd={onAdd}/>
  </section>
}

function Uniform({ onAdd }) {
  const [pair, setPair] = useState([products[0], products[2]])
  const [fit, setFit] = useState(['M', 'M'])
  const { net, subtotal } = totals(pair.map(p => ({ ...p, quantity: 1 })))
  return <article className="uniform">
    <div className="looks">{pair.map(p => <img key={p.id} src={p.img} loading="lazy" alt={p.name}/>)}</div>
    <div><h3>Build Your Uniform</h3><p>Pair any tee with cargos or a hoodie for an automatic 10% off.</p>
      {pair.map((p, i) => <div className="pair" key={p.group}>
        <select aria-label={i ? 'Cargo or hoodie' : 'Tee'} value={p.id} onChange={e => setPair(pair.map(item => item === p ? products.find(x => x.id === e.target.value) : item))}>
          {products.filter(x => x.group === p.group).map(x => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
        <select aria-label={p.name + ' size'} value={fit[i]} onChange={e => setFit(fit.map((s,j) => i === j ? e.target.value : s))}>
          {sizes.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>)}
      <button className="action dark" onClick={() => pair.forEach((p,i) => onAdd(p,fit[i]))}>Add bundle <span><s>{formatPrice(subtotal)}</s> {formatPrice(net)}</span></button>
    </div>
  </article>
}
