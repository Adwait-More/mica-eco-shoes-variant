import { useEffect, useRef, useState } from 'react'
import { Minus, Plus, X } from 'lucide-react'
import { formatPrice } from '../prices'

export function Overlay({ title, drawer = false, close, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} aria-label={title} className={drawer ? 'drawer' : 'modal'}
    onCancel={close} onClick={event => event.target === ref.current && close()}>
    <div className="panel">
      <div className="row"><small>NOCTURN / {title}</small>
        <button aria-label={`Close ${title}`} onClick={close}><X/></button>
      </div>
      {children}
    </div>
  </dialog>
}

export function ProductSizeModal({ product, onAdd, onClose }) {
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : '')
  return <Overlay title="Quick view" close={onClose}>
    <div className="detail">
      <img src={product.img} alt={product.name}/>
      <div>
        <h2>{product.name}</h2>
        <strong>{formatPrice(product.price)}</strong>
        <p>{product.description}</p>
        <fieldset><legend>Select size</legend>
          <div className="options">{product.sizes.map(value => <button key={value} aria-pressed={value === size} onClick={() => setSize(value)}>{value}</button>)}</div>
        </fieldset>
        <button className="action" disabled={!size} onClick={() => { onAdd(product,size); onClose() }}>Add to bag · {formatPrice(product.price)}</button>
      </div>
    </div>
  </Overlay>
}

export function CartDrawer({ onClose, cart, count, onChange, clear }) {
  const [stage,setStage] = useState('Bag')
  const total = formatPrice(cart.reduce((sum, item) => sum + item.price * item.quantity, 0))
  return <Overlay drawer title={stage} close={onClose}>
    {stage === 'Confirmed' ? <><h2>Order confirmed<span>.</span></h2><p>Your demo order is complete. No payment was taken.</p></> : <>
      <h2>{stage === 'Bag' ? `Your bag (${count})` : 'Checkout'}</h2>
      {!count && <p>Your bag is empty.</p>}
      {cart.map(item => {
        const label = `${item.name}, size ${item.size}`
        return <article key={`${item.id}-${item.size}`}>
          <img src={item.img} alt=""/>
          <div>
            <div className="row"><strong>{item.name}</strong>{formatPrice(item.price * item.quantity)}</div>
            <small>Size: {item.size}</small>
            {stage === 'Bag' ? <div className="row">
              <div className="row">
                <button aria-label={`Decrease quantity of ${label}`} onClick={() => onChange(item,item.quantity-1)}><Minus size={16}/></button>
                {item.quantity}
                <button aria-label={`Increase quantity of ${label}`} onClick={() => onChange(item,item.quantity+1)}><Plus size={16}/></button>
              </div>
              <button aria-label={`Remove ${label}`} onClick={() => onChange(item,0)}>Remove</button>
            </div> : <p>Qty: {item.quantity}</p>}
          </div>
        </article>
      })}
      {count > 0 && <><p className="row" aria-live="polite">Total <strong>{total}</strong></p>
        {stage === 'Bag' ? <button className="action" onClick={() => setStage('Checkout')}>Checkout</button> : <>
          <p>Demo checkout · No payment will be taken.</p>
          <button className="action" onClick={() => {setStage('Confirmed');clear()}}>Confirm demo order · {total}</button>
          <button className="text-link" onClick={() => setStage('Bag')}>Back to bag</button>
        </>}
      </>}
    </>}
    <a className="text-link" href="#shop" onClick={onClose}>Continue shopping</a>
  </Overlay>
}
