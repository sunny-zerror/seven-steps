"use client";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

function createSlideLabelTexture(name, year, texWidth = 1440, texHeight = 250, isMobile = false) {
  const canvas = document.createElement("canvas");
  canvas.width = texWidth;
  canvas.height = texHeight;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "rgba(0,0,0,0.0)";
  ctx.fillRect(0, 0, texWidth, texHeight);

  const fontSize = isMobile ? "5.5rem" : "2.75rem";
  ctx.font = `normal ${fontSize} 'Khula', sans-serif`;
  ctx.fillStyle = "white";
  ctx.textBaseline = "middle";

  if (name) {
    ctx.textAlign = "left";
    ctx.fillText(name.toUpperCase(), 0, texHeight / 2);
  }

  if (year) {
    ctx.textAlign = "right";
    ctx.fillText(year.toUpperCase(), texWidth, texHeight / 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function applyCurvature(geometry, width, factor) {
  const positions = geometry.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const u = x / (width / 2);
    const offset = -factor * (1 - u * u);
    positions.setZ(i, offset);
  }
  geometry.attributes.position.needsUpdate = true;

  if (!geometry.userData.originalPositions) {
    geometry.userData.originalPositions = new Float32Array(positions.array.length);
    geometry.userData.originalPositions.set(positions.array);
  }

  return geometry;
}


export default function StorySlider({ slides = [] }) {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current || slides.length === 0) return;

    const scene = new THREE.Scene();

    const baseWidth = 1000;
    const baseHeight = window.innerWidth < 768 ? 1500 : 600;
    const fixedAspect = baseWidth / baseHeight;

    const camera = new THREE.PerspectiveCamera(37, fixedAspect, 0.1, 1000);
    camera.position.set(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerWidth / fixedAspect);
    mountRef.current.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableRotate = false;
    renderer.domElement.style.touchAction = 'pan-y';

    const sliderGroup = new THREE.Group();
    sliderGroup.position.set(0, 0, -3);
    scene.add(sliderGroup);

    let images = slides.map((s) => s.image);
    let slideTexts = slides.map((s) => s.name);
    let slideYears = slides.map((s) => s.year);

    if (images.length > 0 && images.length < 6) {
      console.log(`Found ${images.length} slides, duplicating content`);
      slideTexts = [...slideTexts, ...slideTexts];
      slideYears = [...slideYears, ...slideYears];
      images = [...images, ...images];

      if (images.length < 6) {
        slideTexts = [...slideTexts, ...slideTexts.slice(0, 6 - images.length)];
        slideYears = [...slideYears, ...slideYears.slice(0, 6 - images.length)];
        images = [...images, ...images.slice(0, 6 - images.length)];
      }
    }

    const manager = new THREE.LoadingManager();
    manager.onLoad = () => {
      updateOnResize();
    };
    const loader = new THREE.TextureLoader(manager);

    const slideWidth = 2;
    const slideHeight = slideWidth * (4 / 3);

    const totalSlides = images.length;
    const desiredGapFactor = 1;

    const slideWidthWithGap = slideWidth * desiredGapFactor;
    const circumference = slideWidthWithGap * totalSlides;

    const radius = circumference / (2 * Math.PI);

    const createSlideGeometry = () =>
      new THREE.PlaneGeometry(slideWidth, slideHeight, 15, 15);
    const createLabelGeometry = () =>
      new THREE.PlaneGeometry(slideWidth, slideWidth * 0.17, 8, 3);

    images.forEach((imgUrl, index) => {
      loader.load(imgUrl, function (texture) {
        texture.colorSpace = THREE.SRGBColorSpace;

        const geometry = createSlideGeometry();
        applyCurvature(geometry, slideWidth, 0.2);

        const material = new THREE.MeshBasicMaterial({
          map: texture,
          transparent: true,
          side: THREE.DoubleSide,
        });

        const slide = new THREE.Mesh(geometry, material);

        const angle = index * ((2 * Math.PI) / totalSlides);
        slide.position.x = radius * Math.sin(angle);
        slide.position.z = radius * Math.cos(angle);
        slide.lookAt(0, 0, 0);

        const labelWidth = slideWidth;
        const labelHeight = slideWidth * 0.17;

        const labelTexture = createSlideLabelTexture(
          slideTexts[index % slideTexts.length] || `Slide ${index + 1}`,
          slideYears[index % slideYears.length] || "",
          1440,
          200,
          window.innerWidth < 768
        );
        const labelMaterial = new THREE.MeshBasicMaterial({
          map: labelTexture,
          transparent: true,
          depthWrite: false,
        });
        const labelGeometry = createLabelGeometry();
        applyCurvature(labelGeometry, labelWidth, 0.2);

        const labelPlane = new THREE.Mesh(labelGeometry, labelMaterial);
        labelPlane.position.set(0, -slideHeight / 2 - labelHeight / 4, 0);
        slide.add(labelPlane);

        sliderGroup.add(slide);
      });
    });

    let autoRotationSpeed = 0.001;
    let isDragging = false,
      previousX = 0;
    let targetRotationY = sliderGroup.rotation.y;
    let dragVelocity = 0;
    let waveTime = 0;
    let targetWaveAmplitude = 0;
    let currentWaveAmplitude = 0;
    const waveEasingFactor = 0.2;

    const onPointerDown = (event) => {
      isDragging = true;
      previousX = event.clientX;
      autoRotationSpeed = 0;
    };

    const onPointerMove = (event) => {
      if (!isDragging) return;
      const deltaX = event.clientX - previousX;
      dragVelocity = deltaX * 0.01;
      previousX = event.clientX;
      targetRotationY -= deltaX * 0.002;
    };

    const onPointerUp = () => {
      isDragging = false;
      autoRotationSpeed = 0.002;
    };

    const onPointerLeave = () => {
      isDragging = false;
      autoRotationSpeed = 0.002;
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("pointerleave", onPointerLeave);

    function applyWaveEffect(amplitude) {
      if (!sliderGroup.children.length) return;

      targetWaveAmplitude = amplitude;
      currentWaveAmplitude = THREE.MathUtils.lerp(
        currentWaveAmplitude,
        targetWaveAmplitude,
        waveEasingFactor
      );

      if (currentWaveAmplitude < 0.0005) return;

      waveTime += 0.004;
      const distortionCenterX = -radius;
      const distortionWidth = 5;

      sliderGroup.children.forEach((slide) => {
        const slidePos = new THREE.Vector3();
        slide.getWorldPosition(slidePos);

        if (Math.abs(slidePos.x - distortionCenterX) > distortionWidth * 2) {
          return;
        }

        const meshesToDistort = [slide, ...slide.children];

        meshesToDistort.forEach((mesh) => {
          const positions = mesh.geometry?.attributes?.position;
          if (!positions) return;

          if (!mesh.geometry.userData.originalPositions) {
            mesh.geometry.userData.originalPositions = new Float32Array(
              positions.array.length
            );
            mesh.geometry.userData.originalPositions.set(positions.array);
          }

          const originalPositions = mesh.geometry.userData.originalPositions;

          const frequency1 = 2.0;
          const frequency2 = 1.3;
          const frequency3 = 0.8;
          const timeMultiplier1 = 1.0;
          const timeMultiplier2 = 1.2;

          for (let i = 0; i < positions.count; i++) {
            const idx = i * 3;
            const x = originalPositions[idx];
            const y = originalPositions[idx + 1];
            // eslint-disable-next-line no-unused-vars
            const z = originalPositions[idx + 2];

            const vertex = new THREE.Vector3(x, y, 0).applyMatrix4(
              slide.matrixWorld
            );
            const distance = vertex.x - distortionCenterX;
            const falloff = Math.max(
              0,
              1 - Math.pow(distance / distortionWidth, 2)
            );

            const wave =
              currentWaveAmplitude *
              4.0 *
              (Math.sin(vertex.x * frequency1 + waveTime * timeMultiplier1) +
                Math.sin(
                  vertex.x * frequency2 +
                    vertex.y * frequency3 +
                    waveTime * timeMultiplier2
                )) *
              0.5;

            positions.setY(i, y + wave * falloff);
          }

          positions.needsUpdate = true;
        });
      });
    }

    let animationFrameId;
    function animate() {
      animationFrameId = requestAnimationFrame(animate);

      if (!isDragging) {
        targetRotationY += autoRotationSpeed;
        dragVelocity *= 0.95;
      }

      const waveAmplitude = Math.abs(dragVelocity) * 0.1;
      applyWaveEffect(waveAmplitude);

      sliderGroup.rotation.y = THREE.MathUtils.lerp(
        sliderGroup.rotation.y,
        targetRotationY,
        0.1
      );

      controls.update();
      renderer.render(scene, camera);
    }

    let resizeTimeout;
    function updateOnResize() {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        const newWidth = window.innerWidth;
        const newHeight = newWidth / fixedAspect;
        renderer.setSize(newWidth, newHeight);
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
      }, 100);
    }

    window.addEventListener("resize", updateOnResize);
    updateOnResize();
    animate();

    return () => {
      window.removeEventListener("resize", updateOnResize);
      clearTimeout(resizeTimeout);
      cancelAnimationFrame(animationFrameId);
      
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointerleave", onPointerLeave);

      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [slides]);

  return <div ref={mountRef} className="slider-3d-o w-full h-full cursor-grab active:cursor-grabbing" />;
}