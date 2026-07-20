import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';

function BotModel() {
  const group = useRef<THREE.Group>(null);
  useFrame(({ pointer }, delta) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * .35, 5, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * .12, 5, delta);
  });
  return <Float speed={2.4} rotationIntensity={.16} floatIntensity={.35}>
    <group ref={group} rotation={[0,-.15,0]}>
      <RoundedBox args={[1.25,.95,.75]} radius={.22} smoothness={5} position={[0,.4,0]}>
        <meshStandardMaterial color="#dfe9ff" metalness={.75} roughness={.18}/>
      </RoundedBox>
      <RoundedBox args={[.95,.48,.79]} radius={.16} smoothness={4} position={[0,.42,.01]}>
        <meshStandardMaterial color="#07101f" metalness={.5} roughness={.15}/>
      </RoundedBox>
      <mesh position={[-.26,.45,.42]}><sphereGeometry args={[.095,24,24]}/><meshStandardMaterial color="#5ffcff" emissive="#18e8ff" emissiveIntensity={5}/></mesh>
      <mesh position={[.26,.45,.42]}><sphereGeometry args={[.095,24,24]}/><meshStandardMaterial color="#d462ff" emissive="#b52cff" emissiveIntensity={5}/></mesh>
      <mesh position={[0,1.1,0]}><cylinderGeometry args={[.025,.025,.3,12]}/><meshStandardMaterial color="#a9b8d7" metalness={1}/></mesh>
      <mesh position={[0,1.29,0]}><sphereGeometry args={[.075,16,16]}/><meshStandardMaterial color="#ff4fd8" emissive="#ff4fd8" emissiveIntensity={4}/></mesh>
      <RoundedBox args={[.86,.68,.58]} radius={.2} smoothness={4} position={[0,-.45,0]}><meshStandardMaterial color="#5665d8" metalness={.72} roughness={.2}/></RoundedBox>
      <mesh position={[-.66,-.38,0]} rotation={[0,0,-.25]}><capsuleGeometry args={[.11,.48,8,16]}/><meshStandardMaterial color="#aebee1" metalness={.8}/></mesh>
      <mesh position={[.66,-.38,0]} rotation={[0,0,.25]}><capsuleGeometry args={[.11,.48,8,16]}/><meshStandardMaterial color="#aebee1" metalness={.8}/></mesh>
    </group>
  </Float>;
}
export default function Robot() {
  const location = useLocation(); const navigate = useNavigate();
  const onContact = location.pathname === '/contact';
  return <motion.button aria-label={onContact ? 'Your Velyx project guide' : 'Take me to contact'} onClick={() => !onContact && navigate('/contact')}
    className={`robot-shell ${onContact ? 'robot-contact' : ''}`} layout transition={{ type:'spring', stiffness:75, damping:18 }}>
    <span className="robot-label">{onContact ? 'LET’S BUILD' : 'NEED A GUIDE?'}</span>
    <Canvas camera={{ position:[0,0,4.2], fov:38 }} dpr={[1,1.5]} gl={{ alpha:true, antialias:true }}>
      <ambientLight intensity={1.4}/><pointLight position={[3,4,4]} intensity={18} color="#51edff"/><pointLight position={[-3,-2,3]} intensity={14} color="#b25cff"/>
      <BotModel/>
    </Canvas>
  </motion.button>;
}
