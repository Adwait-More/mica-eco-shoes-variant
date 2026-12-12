import { useState, useEffect } from 'react'
import { ArrowUpRight, Download } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Overlay } from './Modal'
import { asset } from './Products'

const target = Date.parse('2026-12-23T18:00:00Z')
const date = '23 December 2026 – 18:00 UTC'
const calendar = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Nocturn//Drop//EN','BEGIN:VEVENT','UID:nocturn-20261223@nocturn','DTSTAMP:20261212T000000Z','DTSTART:20261223T180000Z','DTEND:20261223T190000Z','SUMMARY:Nocturn — Next drop',`URL:${location.href.split('#')[0]}#shop`,'BEGIN:VALARM','TRIGGER:-PT15M','ACTION:DISPLAY','DESCRIPTION:Nocturn drops in 15 minutes','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')

export default function Hero({ join }) {
  const reduced = useReducedMotion()
  return <section className="hero">
    {['portrait','tee','bag','back','hoodie'].map(photo => <div key={photo} className={`shot ${photo}`}>
      <motion.img src={asset(photo)} alt="" whileHover={reduced ? undefined : { scale:1.04, rotate:2 }} />
    </div>)}
    <div className="copy">
      <small className="label">Nocturn — Est. after dark</small>
      <h1>Not for<br/><span>Everyone<i>.</i></span></h1>
      <p>Limited pieces. Unlimited nights.<br/>Streetwear for the ones outside the lines.</p>
      <a className="action" href="#shop">Shop the drop <ArrowUpRight/></a>
      <button className="text-link" onClick={join}>Join the next drop <ArrowUpRight/></button>
    </div>
  </section>
}

export function Transmission({ join }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()),1000)
    return () => clearInterval(timer)
  },[])
  const seconds = Math.max(0, Math.ceil((target-now)/1000))
  const values = [Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60]
  return <section id="transmission">
    <small className="label">Next transmission</small>
    <h2>{seconds ? 'The night is coming.' : 'The drop is live.'}</h2>
    <small>{date}</small>
    <div className="clock" role="timer">{['Days','Hours','Minutes','Seconds'].map((unit,i) => <div key={unit}>{String(values[i]).padStart(2,'0')}<small>{unit}</small></div>)}</div>
    {seconds ? <button className="text-link" onClick={join}>Don’t miss it <ArrowUpRight/></button> : <a className="text-link" href="#shop">Shop the drop <ArrowUpRight/></a>}
  </section>
}

export function Reminder({close}) {
  return <Overlay title="Next transmission" close={close}>
    {Date.now() < target ? <><h2>Join the next drop<span>.</span></h2><small>{date}</small>
      <p>Import the event into your calendar for a reminder 15 minutes before the drop.</p>
      <a className="action" download="nocturn-drop.ics" href={`data:text/calendar;charset=utf-8,${encodeURIComponent(calendar)}`}>Add to calendar <Download/></a></> : <a className="action" href="#shop" onClick={close}>Shop the drop <ArrowUpRight/></a>}
  </Overlay>
}
