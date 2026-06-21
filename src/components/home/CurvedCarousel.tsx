"use client";

import React, { useRef, useEffect, useState } from "react";
import * as THREE from "three";
import { carouselTextureUrl, CAROUSEL_IMAGES } from "@/src/lib/carouselImageUrl";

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
    let cancelled = false;
    let width = container.clientWidth;
    let height = container.clientHeight;
    const isMobileViewport = width < 768;

    // Limit to 5 images on mobile to cut texture memory overhead even further
    const IMAGES = isMobileViewport ? CAROUSEL_IMAGES.slice(0, 5) : CAROUSEL_IMAGES;

    // Detect iOS devices (Safari WebGL optimization)
    const isIOS = typeof navigator !== "undefined" && (
      /iPad|iPhone|iPod/.test(navigator.userAgent) || 
      (navigator.userAgent.includes("Mac") && navigator.maxTouchPoints > 1)
    );

    // Scene Setup
    const scene = new THREE.Scene();
    // Adjusted camera for the inner-depth perspective
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = 22;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobileViewport,
      powerPreference: "high-performance",
      precision: "mediump"
    });
    renderer.setSize(width, height);

    // Capped at 1.75 on mobile (Android/Chrome) and 2.0 on desktop to prevent pixelation while keeping performance optimized
    const maxPixelRatio = isMobileViewport ? 1.50 : 2.0;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxPixelRatio));
    container.appendChild(renderer.domElement);

    // Card Dimensions (Matching the portrait style in your 2nd image)
    const planeWidth = 9.5;
    const planeHeight = 8.0;

    let currentScale = width < 768 ? 0.58 : 1.0;
    camera.position.z = width < 768 ? 13 : 22;
    let currentCurve = width < 768 ? curveAmount * 3.5 : curveAmount;

    const options = {
      speed: baseSpeed,
      gap: planeWidth - 0.01, // Tiny overlap to remove visible gaps
      curve: currentCurve,
      direction: -1,
    };

    const loader = new THREE.TextureLoader();
    const planes: THREE.Mesh[] = [];
    // Reduce geometry segments on mobile to 4 to save vertex shader load
    const segments = isMobileViewport ? 32 : 32;
    const geometry = new THREE.PlaneGeometry(planeWidth, planeHeight, segments, segments);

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
    let planeSpace = (planeWidth * currentScale) - 0.01;
    let totalWidth = slideAmount * planeSpace;

    const INITIAL_TEXTURE_COUNT = isMobileViewport ? 2 : 4;

    const createPlane = (texture: THREE.Texture, i: number) => {
      const material = new THREE.ShaderMaterial({
        uniforms: {
          uTex: { value: texture },
          uCurve: { value: currentCurve },
          uCornerRadius: { value: cornerRadius },
        },
        vertexShader,
        fragmentShader,
        transparent: true,
        side: THREE.FrontSide, // Enable backface culling to save rendering processing
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.scale.set(currentScale, currentScale, 1);
      mesh.position.x = (i - slideAmount / 2) * planeSpace;
      mesh.position.z = i * 0.001;
      scene.add(mesh);
      planes.push(mesh);
    };

    let loadedCount = 0;
    const markLoaded = () => {
      loadedCount += 1;
      if (loadedCount >= INITIAL_TEXTURE_COUNT) {
        setIsLoaded(true);
      }
    };

    const loadTexture = (img: string, i: number) => {
      const src = carouselTextureUrl(img, isMobileViewport);
      loader.load(
        src,
        (texture) => {
          if (cancelled) {
            texture.dispose();
            return;
          }
          texture.minFilter = THREE.LinearFilter;
          texture.magFilter = THREE.LinearFilter;
          texture.generateMipmaps = false;
          createPlane(texture, i);
          markLoaded();
        },
        undefined,
        (err) => {
          console.error("Failed to load texture:", src, err);
          // Proceed with loader counting to prevent the loading screen from spinning infinitely
          markLoaded();
        }
      );
    };

    IMAGES.slice(0, INITIAL_TEXTURE_COUNT).forEach((img, i) => {
      loadTexture(img, i);
    });

    const loadRemaining = () => {
      IMAGES.slice(INITIAL_TEXTURE_COUNT).forEach((img, i) => {
        loadTexture(img, i + INITIAL_TEXTURE_COUNT);
      });
    };

    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(loadRemaining, { timeout: 2500 });
    } else {
      window.setTimeout(loadRemaining, 1200);
    }

    let scrollX = 0;
    let velocity = 0;
    let isDragging = false;
    let startX = 0;
    let dragStartScrollX = 0;
    let lastX = 0;
    let requestRef: number | null = null;
    let isIntersecting = true;
    let isPageVisible = !document.hidden;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      startX = e.clientX;
      lastX = startX;
      dragStartScrollX = scrollX;
      velocity = 0;
      container.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const currentX = e.clientX;
      const deltaX = currentX - startX;
      const pxToUnits = (camera.position.z / container.clientWidth) * 2.5;
      
      scrollX = dragStartScrollX + deltaX * pxToUnits;
      velocity = (currentX - lastX) * pxToUnits;
      lastX = currentX;
    };

    const onPointerUp = () => {
      if (!isDragging) return;
      isDragging = false;
      container.style.cursor = "grab";
    };

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    container.style.cursor = "grab";

    const animate = () => {
      if (!isIntersecting || !isPageVisible) {
        requestRef = null;
        return;
      }
      const fixedDelta = 1 / 60;

      if (isDragging) {
        velocity *= 0.8;
      } else {
        scrollX += velocity;
        velocity *= 0.92; // decay velocity

        // Slower, stable movement auto-scroll
        scrollX += options.direction * (options.speed * 0.5) * fixedDelta * 10.0;
      }

      // Calculate visibility threshold based on current camera Z and aspect ratio
      const visibleHeight = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
      const visibleWidth = visibleHeight * camera.aspect;
      const halfVisibleWidth = visibleWidth / 2;
      // Card width is planeWidth * currentScale. Card is visible if its edges fall within screen bounds.
      const threshold = halfVisibleWidth + (planeWidth * currentScale) / 2 + 1.0;

      planes.forEach((mesh, i) => {
        let posX = (i - slideAmount / 2) * planeSpace + scrollX;
        const halfTotal = totalWidth / 2;

        // Use modulo-like logic for seamless looping
        while (posX < -halfTotal) posX += totalWidth;
        while (posX > halfTotal) posX -= totalWidth;

        mesh.position.x = posX;

        // Optimize: Hide off-screen meshes to prevent vertex and fragment shader processing
        mesh.visible = Math.abs(posX) < threshold;
      });

      renderer.render(scene, camera);
      requestRef = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const currentlyIntersecting = entry ? entry.isIntersecting : true;
        if (currentlyIntersecting && !isIntersecting) {
          isIntersecting = true;
          if (requestRef === null && isPageVisible) {
            requestRef = requestAnimationFrame(animate);
          }
        } else if (!currentlyIntersecting) {
          isIntersecting = false;
          if (requestRef !== null) {
            cancelAnimationFrame(requestRef);
            requestRef = null;
          }
        }
      },
      { threshold: 0 }
    );
    observer.observe(container);

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible && isIntersecting && requestRef === null) {
        requestRef = requestAnimationFrame(animate);
      } else if (!isPageVisible && requestRef !== null) {
        cancelAnimationFrame(requestRef);
        requestRef = null;
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    requestRef = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const isMobile = w < 768;
      currentScale = isMobile ? 0.58 : 1.0;
      camera.position.z = isMobile ? 13 : 22;
      currentCurve = isMobile ? curveAmount * 3.5 : curveAmount;

      planeSpace = (planeWidth * currentScale) - 0.01;
      totalWidth = slideAmount * planeSpace;

      planes.forEach((mesh) => {
        mesh.scale.set(currentScale, currentScale, 1);
        const mat = mesh.material as THREE.ShaderMaterial;
        mat.uniforms.uCurve.value = currentCurve;
      });
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelled = true;
      if (requestRef !== null) {
        cancelAnimationFrame(requestRef);
      }
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);

      renderer.dispose();
      geometry.dispose();
      planes.forEach((p) => {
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
        className="w-full h-[280px] md:h-[500px] relative transition-opacity duration-1000"
        style={{
          opacity: isLoaded ? 1 : 0,
          cursor: "default"
        }}
      />
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="w-10 h-10 border-[3px] border-black/10 border-t-[#007CBA] rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
};

export default CurvedCarousel;
