import { ArrowUpRight, Activity, BrainCircuit, Dumbbell, ShieldCheck } from 'lucide-react';
import type { Project } from '../types';

export default function ProjectPreview({ project, index }:{ project:Project; index:number }) {
  const theme=index%4;
  const domain=project.title.toLowerCase().replaceAll(' ','');
  return <div className={`site-preview preview-${theme}`}>
    <div className="browser-bar"><i/><i/><i/><span>{domain}.com</span></div>
    {theme===0 && <><div className="finance-nav"><strong>NOVA/</strong><span>Personal&nbsp;&nbsp; Business&nbsp;&nbsp; Insights</span><b>OPEN ACCOUNT</b></div><div className="finance-ui"><div><small>SMARTER MONEY</small><h3>Finance moves<br/><em>at your speed.</em></h3><p>One intelligent place for your financial life.</p><span>GET STARTED <ArrowUpRight/></span></div><div className="finance-phone"><b>YOUR BALANCE</b><strong>$48,290</strong><div className="finance-wave"/><small>+12.8% this month</small></div></div></>}
    {theme===1 && <><div className="aura-nav"><strong>AURA</strong><span>SHOP&nbsp;&nbsp; SCIENCE&nbsp;&nbsp; JOURNAL</span><b>01 BAG</b></div><div className="aura-ui"><div className="aura-grain"/><small>DAILY RITUALS / 01</small><h3>Glow from<br/>within.</h3><p>Clinically intelligent wellness, beautifully simple.</p><span>DISCOVER THE FORMULA</span><div className="aura-product"><i/><b>AURA</b><em>balance</em></div></div></>}
    {theme===2 && <><div className="kinetic-nav"><strong>KINETIC—AI</strong><span>PLATFORM&nbsp;&nbsp; RESEARCH&nbsp;&nbsp; DOCS</span><i>REQUEST ACCESS</i></div><div className="kinetic-ui"><div className="code-rain">101101<br/>011010<br/>110101</div><small><BrainCircuit/> INTELLIGENCE INFRASTRUCTURE</small><h3>MAKE AI<br/><em>MOVE.</em></h3><p>Deploy intelligence at the speed of thought.</p><div className="ai-node"><i/><i/><i/><i/><b>KI</b></div></div></>}
    {theme===3 && <><div className="form-nav"><strong>FORM°</strong><span>TRAIN&nbsp;&nbsp; EQUIP&nbsp;&nbsp; COMMUNITY</span><b>JOIN NOW</b></div><div className="form-ui"><div className="form-stripes"/><small>NO EXCUSES / 2026</small><h3>BUILT FOR<br/><em>MORE.</em></h3><span>START TRAINING <ArrowUpRight/></span><div className="form-badge"><Dumbbell/><b>96</b><small>POWER SCORE</small></div></div></>}
    <div className="preview-tag">{theme===0?<ShieldCheck/>:theme===1?<Activity/>:theme===2?<BrainCircuit/>:<Dumbbell/>}<span>{project.title}</span></div>
  </div>;
}
