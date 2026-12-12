import { ArrowUpRight } from 'lucide-react'

const pillars = [
  ['D2C margin engine', 'Skipping retail middlemen lets us deliver ₹3,000-grade quality at ₹899–₹2,199 for core pieces.', '55%+ gross margin'],
  ['Micro-batch production', 'Small runs and made-to-order DTF and screen printing in-house eliminate dead stock.', 'Under 30 days of inventory'],
  ['Prepaid-first checkout', 'Instant UPI and card incentives reduce return-to-origin trips, protecting profit from the first order.', 'Under 5% RTO'],
  ['Omnichannel scale', 'From our D2C site to college pop-ups, then high-margin owned flagship stores and B2B college and corporate merch.', 'Retail & B2B growth'],
]

export default function BusinessModelInvestorSection() {
  return <section id="business-model" className="section dark">
    <div id="business">
      <div className="section-label">04 / Business model: How we earn & scale</div>
      <h2>How We Keep Quality High &amp; Prices Honest</h2>
      <div className="grid rf-pillars">
        {pillars.map(([title, copy, metric], index) =>
          <article key={title} className="metric">
            <span className="eyebrow">0{index + 1} <ArrowUpRight aria-hidden="true" size={18}/></span>
            <h3>{title}</h3>
            <p>{copy}</p>
            <small>Target / {metric}</small>
          </article>
        )}
      </div>
    </div>
  </section>
}
