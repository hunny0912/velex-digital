import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import Lenis from 'lenis';

const Robot = lazy(() => import('./Robot'));

const links = [['/','Home','A new digital standard'],['/services','Services','What we build'],['/work','Work','Selected impact'],['/process','Process','How we move'],['/contact','Contact','Start a conversation']];
export default function Layout({ children }:{ children:ReactNode }) {
  const [open,setOpen] = useState(false); const location=useLocation();
  useEffect(() => { const lenis=new Lenis({ duration:1.15, smoothWheel:true }); let frame=0; const raf=(t:number)=>{lenis.raf(t);frame=requestAnimationFrame(raf)}; frame=requestAnimationFrame(raf); return()=>{cancelAnimationFrame(frame);lenis.destroy()} },[]);
  useEffect(()=>{ setOpen(false); window.scrollTo(0,0) },[location.pathname]);
  return <div className="site-shell">
    <div className="noise"/><div className="cursor-glow"/>
    <header className="nav-wrap"><Link className="brand" to="/" aria-label="Velyx Digital home"><span className="brand-mark">V</span><span>VELYX<small>DIGITAL</small></span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(([to,label])=><NavLink key={to} to={to} className={({isActive})=>isActive?'active':''}><span>{label}</span></NavLink>)}</nav>
      <a className="phone-pill" href="tel:+12149498249"><span className="phone-status"/><span><small>LET'S TALK</small>+1 (214) 949-8249</span><Phone size={15}/></a>
      <button className={`menu-btn ${open?'is-open':''}`} onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Toggle menu"><span>{open?'CLOSE':'MENU'}</span>{open?<X/>:<Menu/>}</button>
    </header>
    <AnimatePresence>{open&&<motion.div className="mobile-menu" initial={{clipPath:'inset(0 0 100% 0)'}} animate={{clipPath:'inset(0 0 0% 0)'}} exit={{clipPath:'inset(0 0 100% 0)'}} transition={{duration:.65,ease:[.76,0,.24,1]}}>
      <div className="menu-aura"/><div className="menu-kicker"><span>EXPLORE VELYX</span><span>05 — PAGES</span></div>
      <nav>{links.map(([to,label,description],i)=><motion.div key={to} initial={{x:-45,opacity:0}} animate={{x:0,opacity:1}} transition={{delay:.18+i*.07,duration:.55}}><NavLink to={to}><small>0{i+1}</small><strong>{label}</strong><em>{description}</em><ArrowUpRight/></NavLink></motion.div>)}</nav>
      <div className="mobile-menu-foot"><span>READY WHEN YOU ARE</span><a href="tel:+12149498249"><Phone size={15}/>+1 (214) 949-8249</a></div>
    </motion.div>}</AnimatePresence>
    <AnimatePresence mode="wait"><motion.main key={location.pathname} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.45}}>{children}</motion.main></AnimatePresence>
    <Suspense fallback={null}><Robot/></Suspense>
    <footer><Link className="brand" to="/"><span className="brand-mark">V</span><span>VELYX<small>DIGITAL</small></span></Link><p>Independent digital growth studio.<br/>Built for brands moving forward.</p><a href="tel:+12149498249">+1 (214) 949-8249 <ArrowUpRight size={16}/></a><span>© {new Date().getFullYear()} VELYX DIGITAL</span></footer>
  </div>
}
