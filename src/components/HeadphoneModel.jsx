
import { useGLTF } from '@react-three/drei'

export default function HeadphoneModel() {
  const { scene } = useGLTF('/models/headphones.glb')

  return (
    <primitive
      object={scene}
      scale={1}
      position={[0, 0, 0]}
    />
  )
}
