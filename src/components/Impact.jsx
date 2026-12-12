import { useState } from 'react'
import { Leaf, ShieldCheck, Wallet } from 'lucide-react'
import { formatPrice, prices } from '../prices'

export default function MeasurableImpactCalculator() {
  const [pieces, setPieces] = useState(9)
  const replacements = Math.ceil(pieces / 3)
  const savings = pieces * 499 - replacements * prices.oversizedTee

  return <section id="impact" className="section">
    <div className="section-label">05 / Measurable impact</div>
    <h2>Why Customers Switch</h2>
    <div className="calculator">
      <div>
        <h3>Impact calculator</h3>
        <p>Save up to 40% annually. One {formatPrice(prices.oversizedTee)} RAWFORM tee outlasts three ₹499 fast-fashion tees.</p>
        <label htmlFor="pieces">How many tees/hoodies do you buy per year?
          <output htmlFor="pieces">{pieces}</output>
        </label>
        <input id="pieces" type="range" min="3" max="30" step="1" value={pieces}
          onChange={e => setPieces(Number(e.target.value))}/>
        <div className="rf-range"><span>3</span><span>30</span></div>
      </div>
      <div className="results" aria-live="polite">
        <div><Wallet/><h3>Your wallet</h3><strong>{formatPrice(savings)}</strong>
          <p>Estimated annual savings with {replacements} RAWFORM {replacements === 1 ? 'piece' : 'pieces'} at tee prices.</p>
        </div>
        <div><Leaf/><h3>Environment</h3><strong>60%</strong>
          <p>Less textile waste and water use targeted through durable fabrics and zero-overproduction micro-batches. {pieces-replacements} fewer pieces a year.</p>
        </div>
      </div>
    </div>
    <div id="guarantee" className="guarantee">
      <ShieldCheck size={30}/>
      <div><h3>90-Day Replacement Guarantee</h3>
        <p>If your garment shrinks, fades or the print cracks within 90 days of delivery, reply to your order email with a photo for a replacement.</p>
      </div>
    </div>
  </section>
}
