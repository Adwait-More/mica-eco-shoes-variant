import { useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, CreditCard, Layers, PackageCheck, ShieldCheck } from 'lucide-react'

const benefits = [[Layers, '260–400 GSM Aero-Cotton™'], [ShieldCheck, '90-Day Shape Guarantee'], [PackageCheck, 'Micro-Batch Zero Dead Stock'], [CreditCard, 'Extra 5% Off Prepaid Orders']]
const looks = ['campaign', 'layer', 'street']
const captions = ['The everyday uniform', 'Heavyweight layers', 'After hours']

export default function Hero() {
  const [slide, setSlide] = useState(0)
  return <>
    <section id="top" aria-labelledby="campaign" className="hero dark">
      <img className={looks[slide]} src={`/${looks[slide]}.webp`} alt="" fetchPriority="high"/>
      <div className="hero-copy">
        <span className="eyebrow"><b className="dot"/>Drop 01 <i/> Made in India</span>
        <h1 id="campaign">STOP BUYING<br/> CLOTHES THAT DIE<br/> <em>IN 5 WASHES.</em></h1>
        <p>Fast fashion shrinks, fades, and traps heat. Meet India's first climate-adaptive heavyweight streetwear—engineered for 3x lifespan at zero luxury markup.</p>
        <div className="actions">
          <a className="action lime" href="#shop">Shop Drop 01 <ArrowRight size={19}/></a>
          <a className="action outline" href="#innovation">See the innovation <ArrowDown size={17}/></a>
        </div>
      </div>
      <div className="slides">
        <span className="look-caption">{captions[slide]}</span>
        <small aria-live="polite">0{slide + 1} <i/> 03</small>
        <button aria-label="Previous look" onClick={() => setSlide((slide + 2) % 3)}><ArrowLeft size={19}/></button>
        <button aria-label="Next look" onClick={() => setSlide((slide + 1) % 3)}><ArrowRight size={19}/></button>
      </div>
    </section>
    <ul aria-label="Shopping benefits" className="trust-strip">
      {benefits.map(([Icon, text]) => <li key={text}><Icon size={22} strokeWidth={1.7}/>{text}</li>)}
    </ul>
  </>
}
