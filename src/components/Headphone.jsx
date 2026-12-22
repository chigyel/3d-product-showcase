
import { useGLTF } from '@react-three/drei'

function Headphone() {
  const { scene } = useGLTF('/models/headphones.glb')

  return (
    <primitive
      object={scene}
      scale={1}
      position={[0, 0, 0]}
    />
  )
}

useGLTF.preload('/models/headphones.glb')

export default Headphone
