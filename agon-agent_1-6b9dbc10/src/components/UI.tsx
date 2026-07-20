import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
export function Eyebrow({children}:{children:ReactNode}){return <span className="eyebrow"><i/>{children}</span>}
export function Reveal({children,className=''}:{children:ReactNode,className?:string}){return <motion.div className={className} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-80px'}} transition={{duration:.75,ease:[.2,.8,.2,1]}}>{children}</motion.div>}
export function CTA({to,children,secondary=false}:{to:string,children:ReactNode,secondary?:boolean}){return <Link to={to} className={`cta ${secondary?'secondary':''}`}>{children}<ArrowUpRight size={18}/></Link>}
export function Loader(){return <div className="loader-wrap"><div className="loader-orbit"/><p>Loading the Velyx universe</p></div>}
export function ErrorState({message}:{message:string}){return <div className="error-card"><b>Signal interrupted.</b><p>{message}</p><button onClick={()=>location.reload()}>Reconnect</button></div>}
export function PageIntro({index,label,title,copy}:{index:string,label:string,title:string,copy:string}){return <section className="page-intro"><div className="orb orb-one"/><Eyebrow>{index} / {label}</Eyebrow><motion.h1 initial={{y:70,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:.8}}>{title}</motion.h1><motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.35}}>{copy}</motion.p><div className="scroll-line"/></section>}
