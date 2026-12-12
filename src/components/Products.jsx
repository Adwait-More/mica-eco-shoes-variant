import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { formatPrice } from '../prices'

export const asset = name => `${import.meta.env.BASE_URL}nocturn/${name}.webp`
const sizes = ['XS','S','M','L','XL','XXL']
const products = [
  ['tee','No Signal Graphic Tee',48,'Washed black cotton with a distressed front graphic. Oversized fit.',sizes],
  ['bag','Utility Crossbody Bag',65,'Compact nylon body with a zip closure and adjustable strap.'],
  ['hoodie','Concrete Oversized Hoodie',110,'Heavyweight grey fleece with a dropped shoulder and ribbed cuffs.',sizes],
  ['hat','Night Shift Beanie',28,'Black rib knit with a deep fold-over cuff.']
].map(([id,name,price,description,sizes=['One size']]) => ({id,name,price,description,sizes,img:asset(id)}))

const bagKey = 'nocturn-cart'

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

export default function Products({view}) {
  const reduced = useReducedMotion()
  return <section className="chapter" id="shop">
    <small>01 / The current chapter</small>
    <h2>Afterhours<span>.</span></h2>
    <p>Heavyweight essentials. Made for life after the last train.</p>
    <a href="#pieces" className="text-link">Explore all pieces <ArrowUpRight/></a>
    <div className="products" id="pieces">{products.map(product =>
      <motion.button key={product.id} initial={reduced ? false : {y:18}} whileInView={{y:0}} viewport={{once:true}} onClick={() => view(product)}>
        <div className="piece"><img loading="lazy" src={product.img} alt={product.name} onError={e => {e.currentTarget.hidden=true}}/><small>Drop / 010</small><small>Available</small><ArrowUpRight/></div>
        <strong>{product.name}</strong><small>View piece ↗</small>{formatPrice(product.price)}
      </motion.button>)}</div>
  </section>
}
