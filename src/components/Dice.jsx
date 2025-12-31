import { useEffect, useRef } from "react";
import * as THREE from "three";

const Dice = ({ x, y }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    camera.position.z = 3;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });

    renderer.setSize(140, 140);
    mountRef.current.appendChild(renderer.domElement);

    // Dice
    const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.4,
      roughness: 0.3,
    });

    const dice = new THREE.Mesh(geometry, material);
    scene.add(dice);

    // Light
    const light = new THREE.PointLight(0xffffff, 1.2);
    light.position.set(3, 3, 5);
    scene.add(light);

    // Random roll
    dice.rotation.x = Math.random() * Math.PI * 2;
    dice.rotation.y = Math.random() * Math.PI * 2;

    const animate = () => {
      requestAnimationFrame(animate);
      dice.rotation.x += 0.03;
      dice.rotation.y += 0.03;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      renderer.dispose();
      if (mountRef.current) {
        mountRef.current.innerHTML = "";
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: "absolute",
        left: x,
        top: y,
        pointerEvents: "none",
        zIndex: 10,
      }}
    />
  );
};

export default Dice;
