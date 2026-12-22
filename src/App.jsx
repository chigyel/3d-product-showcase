
import { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  OrbitControls,
  Environment,
  ContactShadows
} from '@react-three/drei';

import HeadphoneModel from './components/HeadphoneModel';
import './App.css';

function App() {

  const [color, setColor] = useState('#d6a85c');

  const colors = [
    { name: 'Gold', value: '#d6a85c' },
    { name: 'Black', value: '#222222' },
    { name: 'Silver', value: '#c0c0c0' },
    { name: 'Blue', value: '#4169e1' }
  ];

  return (
    <div className="website">

      <nav className="navbar">
        <h2>SONIQ.</h2>
        <div>Premium Audio Experience</div>
      </nav>

      <main className="hero">

        <section className="product-info">
          <p className="tagline">NEXT GENERATION AUDIO</p>

          <h1>Experience Sound Like Never Before.</h1>

          <p className="description">
            Discover premium wireless headphones
            designed for incredible sound quality,
            comfort and style.
          </p>

          <h2>$299.00</h2>

          <p>Select your color:</p>

          <div className="colors">
            {colors.map((item) => (
              <button
                key={item.name}
                className="color-button"
                style={{
                  backgroundColor: item.value,
                  outline: color === item.value
                    ? '3px solid white'
                    : 'none'
                }}
                onClick={() => setColor(item.value)}
                aria-label={item.name}
                title={item.name}
              />
            ))}
          </div>

          <button className="buy-button">
            Explore Product
          </button>
        </section>

        <section className="model-container">

          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>

            <Suspense fallback={null}>

              <ambientLight intensity={1.5} />

              <directionalLight
                position={[3, 5, 5]}
                intensity={2}
              />

              <Environment preset="studio" />

              <HeadphoneModel />

              <ContactShadows
                position={[0, -1.3, 0]}
                opacity={0.5}
                scale={5}
                blur={2}
              />

              <OrbitControls
                enablePan={false}
                enableZoom={true}
                autoRotate={true}
                autoRotateSpeed={1.5}
                minDistance={3}
                maxDistance={7}
                maxPolarAngle={Math.PI / 1.7}
              />

            </Suspense>

          </Canvas>

        </section>

      </main>

    </div>
  );
}

export default App;
