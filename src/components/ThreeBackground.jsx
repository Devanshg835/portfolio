import { useEffect, useRef } from "react";
import * as THREE from "three";

// Signature element: a "signal network" — nodes drifting like a circuit/neural
// graph, connected by lines that fade with distance, reacting gently to the
// mouse. Ties together the IoT (circuit) + AI (neural net) themes.
export default function ThreeBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 60;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const isMobile = width < 768;
    const NODE_COUNT = isMobile ? 45 : 90;
    const RANGE = 55;

    const nodes = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        pos: new THREE.Vector3(
          (Math.random() - 0.5) * RANGE * 2,
          (Math.random() - 0.5) * RANGE * 1.2,
          (Math.random() - 0.5) * RANGE
        ),
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02
        ),
      });
    }

    const pointsGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(NODE_COUNT * 3);
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: 0x5eead4,
      size: 0.9,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    scene.add(points);

    const maxLines = NODE_COUNT * 8;
    const lineGeo = new THREE.BufferGeometry();
    const linePositions = new Float32Array(maxLines * 2 * 3);
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x8b7cf6,
      transparent: true,
      opacity: 0.18,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    const mouse = { x: 0, y: 0 };
    const handleMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove);

    const LINK_DIST = 14;
    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      for (let i = 0; i < NODE_COUNT; i++) {
        const n = nodes[i];
        n.pos.add(n.vel);
        ["x", "y", "z"].forEach((axis) => {
          if (n.pos[axis] > RANGE || n.pos[axis] < -RANGE) n.vel[axis] *= -1;
        });
        positions[i * 3] = n.pos.x;
        positions[i * 3 + 1] = n.pos.y;
        positions[i * 3 + 2] = n.pos.z;
      }
      pointsGeo.attributes.position.needsUpdate = true;

      let lineIdx = 0;
      for (let i = 0; i < NODE_COUNT && lineIdx < maxLines; i++) {
        for (let j = i + 1; j < NODE_COUNT && lineIdx < maxLines; j++) {
          const d = nodes[i].pos.distanceTo(nodes[j].pos);
          if (d < LINK_DIST) {
            linePositions[lineIdx * 6] = nodes[i].pos.x;
            linePositions[lineIdx * 6 + 1] = nodes[i].pos.y;
            linePositions[lineIdx * 6 + 2] = nodes[i].pos.z;
            linePositions[lineIdx * 6 + 3] = nodes[j].pos.x;
            linePositions[lineIdx * 6 + 4] = nodes[j].pos.y;
            linePositions[lineIdx * 6 + 5] = nodes[j].pos.z;
            lineIdx++;
          }
        }
      }
      // zero out unused segments
      for (let k = lineIdx * 6; k < linePositions.length; k++) linePositions[k] = 0;
      lineGeo.attributes.position.needsUpdate = true;
      lineGeo.setDrawRange(0, lineIdx * 2);

      camera.position.x += (mouse.x * 8 - camera.position.x) * 0.02;
      camera.position.y += (-mouse.y * 5 - camera.position.y) * 0.02;
      camera.lookAt(0, 0, 0);

      scene.rotation.y = t * 0.02;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      pointsGeo.dispose();
      pointsMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 -z-0" aria-hidden="true" />;
}
