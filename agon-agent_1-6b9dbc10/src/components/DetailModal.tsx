import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project, Service } from '../types';

type Detail = ({ kind:'service' } & Service) | ({ kind:'project' } & Project);
export default function DetailModal({ detail, onClose }:{ detail:Detail|null; onClose:()=>void }) {
  return <AnimatePresence>{detail && <motion.div className="detail-modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} role="dialog" aria-modal="true" aria-label={`${detail.title} information`} onClick={onClose}>
    <motion.div className="detail-panel" style={{'--detail-accent':detail.accent} as React.CSSProperties} initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{duration:.55,ease:[.76,0,.24,1]}} onClick={e=>e.stopPropagation()}>
      <button className="detail-close" onClick={onClose} aria-label="Close information"><span>CLOSE</span><X/></button>
      <div className="detail-orb"/>
      <span className="detail-type">{detail.kind==='service' ? `CAPABILITY ${detail.code}` : `${detail.category} · ${detail.year}`}</span>
      <h2>{detail.title}</h2>
      <p className="detail-summary">{detail.kind==='service' ? detail.description : detail.summary}</p>
      {detail.kind==='service' ? <div className="detail-list"><small>WHAT'S INCLUDED</small>{detail.capabilities.map(item=><span key={item}><Check/>{item}</span>)}</div> : <div className="detail-result"><small>MEASURED IMPACT</small><strong>{detail.metric}</strong><span>{detail.metric_label}</span></div>}
      <div className="detail-next"><p>{detail.kind==='service'?'Have a challenge this capability could solve?':'Want to create measurable momentum like this?'}</p><Link to="/contact" onClick={onClose}>START A PROJECT <ArrowUpRight/></Link></div>
    </motion.div>
  </motion.div>}</AnimatePresence>;
}
