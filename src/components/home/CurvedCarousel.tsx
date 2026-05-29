"use client";

import React, { useRef, useEffect, useState } from "react";
import * as THREE from "three";

const IMAGES = [
  "/images/carousel/11.avif",
  "/images/carousel/13.avif",
  "/images/carousel/9.avif",
  "/images/carousel/14.avif",
  "/images/carousel/15.avif",
  "/images/carousel/1.webp",
  "/images/carousel/2.webp",
  "/images/carousel/3.webp",
  "/images/carousel/4.webp",
  "/images/carousel/5.webp",
  "/images/carousel/6.avif",
  "/images/carousel/8.webp",
];

interface CurvedCarouselProps {
  baseSpeed?: number;
  curveAmount?: number;
  cornerRadius?: number;
}

const CurvedCarousel = ({
  baseSpeed = 0.20,
  curveAmount = 0.03,
  cornerRadius = 0.0
}: CurvedCarouselProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    let width = container.clientWidth;
    let height = container.clientHeight;

    // Scene Setup
    const scene = new THREE.Scene();
    // Adjusted camera for the inner-depth perspective
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = 22;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Card Dimensions (Matching the portrait style in your 2nd image)
    const planeWidth = 9.5;
    const planeHeight = 8.0;

    const options = {
      speed: baseSpeed,
      gap: planeWidth - 0.01, // Tiny overlap to remove visible gaps
      curve: curveAmount,
      direction: -1,
    };

    const loader = new THREE.TextureLoader();
    const planes: THREE.Mesh[] = [];
    const geometry = new THREE.PlaneGeometry(planeWidth, planeHeight, 32, 32);

    // CONCAVE VERTEX SHADER - Edges come forward
    const vertexShader = `
      uniform float uCurve;
      varying vec2 vUv;

      void main() {
          vUv = uv;
          
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          
          float angle = worldPos.x * uCurve;
          float radius = 1.0 / uCurve;
          
          vec4 curvedWorldPos = worldPos;
          curvedWorldPos.x = sin(angle) * radius;
          
          // INVERTED Z-MATH: This pulls the edges toward the camera (inner depth)
          curvedWorldPos.z = (1.0 - cos(angle)) * radius; 
          
          gl_Position = projectionMatrix * viewMatrix * curvedWorldPos;
      }
    `;

    // FRAGMENT SHADER - Rounded Corners & Edge Fade
    const fragmentShader = `
      uniform sampler2D uTex;
      uniform float uCornerRadius;
      varying vec2 vUv;
      
      // Math function to calculate rounded corners perfectly
      float roundedBoxSDF(vec2 CenterPosition, vec2 Size, float Radius) {
          return length(max(abs(CenterPosition) - Size + Radius, 0.0)) - Radius;
      }

      void main() {
          vec4 texColor = texture2D(uTex, vUv);
          
          // Only apply rounded corners if radius > 0
          if (uCornerRadius > 0.001) {
              float edgeSoftness = 0.01;
              float distance = roundedBoxSDF(vUv - 0.5, vec2(0.5), uCornerRadius);
              float alpha = smoothstep(0.0, -edgeSoftness, distance);
              gl_FragColor = vec4(texColor.rgb, texColor.a * alpha);
          } else {
              gl_FragColor = texColor;
          }
      }
    `;

    const slideAmount = IMAGES.length;
    const planeSpace = options.gap;
    const totalWidth = slideAmount * planeSpace;

    IMAGES.forEach((img, i) => {
      loader.load(img, (texture) => {
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.generateMipmaps = false;

        const material = new THREE.ShaderMaterial({
          uniforms: {
            uTex: { value: texture },
            uCurve: { value: options.curve },
            uCornerRadius: { value: cornerRadius }
          },
          vertexShader,
          fragmentShader,
          transparent: true,
          side: THREE.DoubleSide
        });

        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.x = (i - slideAmount / 2) * planeSpace;
        // Tiny Z-offset to prevent z-fighting when cards overlap
        mesh.position.z = i * 0.001;
        scene.add(mesh);
        planes.push(mesh);

        if (planes.length === slideAmount) setIsLoaded(true);
      });
    });

    let scrollX = 0;
    let requestRef: number;

    const animate = () => {
      // Use a fixed delta to prevent "jumping" or "jitter" during frame drops or scrolls.
      // This ensures perfectly smooth movement relative to the display refresh.
      const fixedDelta = 1 / 60;

      // Slower, stable movement
      scrollX += options.direction * (options.speed * 0.5) * fixedDelta * 10.0;

      planes.forEach((mesh, i) => {
        let posX = (i - slideAmount / 2) * planeSpace + scrollX;
        const halfTotal = totalWidth / 2;

        // Use modulo-like logic for seamless looping
        while (posX < -halfTotal) posX += totalWidth;
        while (posX > halfTotal) posX -= totalWidth;

        mesh.position.x = posX;
      });

      renderer.render(scene, camera);
      requestRef = requestAnimationFrame(animate);
    };

    requestRef = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(requestRef);
      window.removeEventListener("resize", handleResize);


      renderer.dispose();
      geometry.dispose();
      planes.forEach(p => {
        const mat = p.material as THREE.ShaderMaterial;
        mat.dispose();
        mat.uniforms.uTex.value.dispose();
      });
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [baseSpeed, curveAmount, cornerRadius]);

  return (
    <div className="relative w-full overflow-hidden">
      <div
        ref={containerRef}
        className="w-full h-[500px] md:h-[500px] relative transition-opacity duration-1000"
        style={{
          opacity: isLoaded ? 1 : 0,
          cursor: "default"
        }}
      />
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="w-10 h-10 border-[3px] border-white/20 border-t-white rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
};

export default CurvedCarousel;