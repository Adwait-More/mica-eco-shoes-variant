import { useEffect, useRef, useState } from 'react'
import { Minus, Plus, X } from 'lucide-react'
import { totals, formatPrice } from '../prices'

export function Overlay({ title, drawer = false, close, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} aria-label={title} className={drawer ? 'rf-cart' : 'rf-size'}
    onCancel={close} onClick={event => event.target === ref.current && close()}>
    <div className="rf-panel">
      <div className="rf-row"><small>RAWFORM / {title}</small>
        <button aria-label={`Close ${title}`} onClick={close}><X/></button>
      </div>
      {children}
    </div>
  </dialog>
}

export function ProductSizeModal({ product, onAdd, onClose }) {
  const [size, setSize] = useState('')
  return <Overlay title="Quick view" close={onClose}>
    <div className="rf-size-grid">
      <img src={product.img} alt={product.name}/>
      <div>
        <h2>{product.name}</h2>
        <strong>{formatPrice(product.price)}</strong>
        <p>{product.gsm} GSM · {product.description}</p>
        <p>Fit guide: Relaxed, unisex fit. Order your usual size or size down for a closer cut.</p>
        <fieldset>
          <legend>Select size</legend>
          <div className="rf-options">
            {product.sizes.map(value => <button key={value} aria-pressed={value === size}
              onClick={() => setSize(value)}>{value}</button>)}
          </div>
        </fieldset>
        <details><summary>Size Chart</summary>
          <p>Body measurements in inches</p>
          <table><thead><tr><th>Size</th><th>Chest</th><th>Waist</th></tr></thead>
            <tbody>{product.sizes.map((s,i) => <tr key={s}><td>{s}</td><td>{36+i*2}</td><td>{28+i*2}</td></tr>)}</tbody>
          </table>
        </details>
        <button className="rf-action" disabled={!size} onClick={() => { onAdd(product, size); onClose() }}>
          Add to bag · {formatPrice(product.price)}
        </button>
      </div>
    </div>
  </Overlay>
}

export function CartDrawer({ onClose, cart, count, onChange, clear }) {
  const [stage, setStage] = useState('bag')
  const [method, setMethod] = useState('UPI')
  const { subtotal, discount, net, shipping, prepaid, payable } = totals(cart)
  if (stage === 'done') return <Overlay title="Order confirmed" close={onClose}>
    <h2>Order confirmed</h2><p>Your demo order via {method} is complete. No payment was taken.</p>
    <button className="rf-action" onClick={onClose}>Continue shopping</button>
  </Overlay>
  if (stage === 'pay') return <Overlay title="Prepaid Checkout" close={onClose}>
    <h2>Prepaid checkout</h2>
    <p className="rf-row">Merchandise after bundles <b>{formatPrice(net)}</b></p>
    <p className="rf-row">Prepaid savings (5%) <b>−{formatPrice(prepaid)}</b></p>
    <p className="rf-row">Shipping <b>{shipping ? formatPrice(shipping) : 'Free'}</b></p>
    <div className="rf-options">{['UPI','Card'].map(m => <button key={m} aria-pressed={method === m} onClick={() => setMethod(m)}>{m}</button>)}</div>
    <p>Demo checkout · No payment will be taken.</p>
    <button className="rf-action" onClick={() => { setStage('done'); clear() }}>Confirm {method} order · {formatPrice(payable)}</button>
    <button onClick={() => setStage('bag')}>Back to bag</button>
  </Overlay>
  return <Overlay title="Bag" drawer close={onClose}>
    <h2>Your bag ({count})</h2>
    <p>{net >= 1499 ? 'Free shipping unlocked' : `${formatPrice(1499-net)} away from free shipping`}</p>
    <progress aria-label="Free shipping" value={Math.min(net,1499)} max="1499"/>
    {!count && <p>Your bag is empty.</p>}
    {cart.map(item => {
      const label = `${item.name}, size ${item.size}`
      return <article key={`${item.id}-${item.size}`} className="rf-line">
        <img src={item.img} alt=""/>
        <div>
          <div className="rf-row"><h3>{item.name}</h3><strong>{formatPrice(item.price * item.quantity)}</strong></div>
          <small>Size {item.size}</small>
          <div className="rf-row">
            <div className="rf-row">
              <button aria-label={`Decrease quantity of ${label}`} onClick={() => onChange(item, item.quantity - 1)}><Minus size={16}/></button>
              {item.quantity}
              <button aria-label={`Increase quantity of ${label}`} onClick={() => onChange(item, item.quantity + 1)}><Plus size={16}/></button>
            </div>
            <button aria-label={`Remove ${label}`} onClick={() => onChange(item, 0)}>Remove</button>
          </div>
        </div>
      </article>
    })}
    <div aria-live="polite">
      <p className="rf-row">Subtotal <strong>{formatPrice(subtotal)}</strong></p>
      {discount > 0 ? <p className="rf-row">Bundle discount <span>−{formatPrice(discount)}</span></p>
        : <p>Pair a tee with cargos or a hoodie to unlock 10% off.</p>}
      <p className="rf-row">Shipping <strong>{shipping ? formatPrice(shipping) : count ? 'Free' : '—'}</strong></p>
      <div className="rf-row">Total <strong>{formatPrice(net + shipping)}</strong></div>
    </div>
    {count > 0 && <button className="rf-action" onClick={() => setStage('pay')}>Proceed to Prepaid Checkout (5% Off)</button>}
    <a className="continue" href="#shop" onClick={onClose}>Continue shopping</a>
  </Overlay>
}
