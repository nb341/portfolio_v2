"use client";

import { useEffect, useRef } from "react";

const shapes = [
  { x: -0.94, y: 0.63, size: 0.28, color: 0xb56aff },
  { x: 0.83, y: 0.68, size: 0.20, color: 0xdcc0ff },
  { x: 0.32, y: 0.83, size: 0.10, color: 0xf39ad7 },
  { x: 0.99, y: -0.64, size: 0.38, color: 0xdf67c5 },
  { x: -0.82, y: -0.68, size: 0.16, color: 0xe99cff },
  { x: -0.45, y: 0.89, size: 0.075, color: 0xa98af7 },
  { x: -0.99, y: -0.17, size: 0.14, color: 0x9a76ea },
  { x: 0.71, y: -0.87, size: 0.075, color: 0xb8a4ff },
];

const entranceDuration = 4400;

export function AmbientScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    async function initialize(canvas: HTMLCanvasElement) {
      const THREE = await import("three").catch(() => null);
      if (cancelled || !THREE) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
      } catch {
        return;
      }

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 30);
      camera.position.z = 10;
      const heroArt = document.querySelector<HTMLElement>(".hero-art");
      const sculpture = new THREE.Group();
      const sculptureGeometries: import("three").BufferGeometry[] = [];
      const sculptureMaterials: import("three").Material[] = [];
      if (heroArt) {
        const ribbon = new THREE.TorusKnotGeometry(0.83, 0.228, 192, 24, 2, 3);
        const positions = ribbon.getAttribute("position");
        const colors = new Float32Array(positions.count * 3);
        const deep = new THREE.Color("#4b168f");
        const violet = new THREE.Color("#8b44ee");
        const lilac = new THREE.Color("#ddbcff");
        const shade = new THREE.Color();
        for (let index = 0; index < positions.count; index++) {
          const height = THREE.MathUtils.clamp((positions.getY(index) + 1.42) / 2.84, 0, 1);
          if (height < 0.52) shade.copy(deep).lerp(violet, height / 0.52);
          else shade.copy(violet).lerp(lilac, (height - 0.52) / 0.48);
          shade.toArray(colors, index * 3);
        }
        ribbon.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        const satin = new THREE.MeshPhysicalMaterial({
          vertexColors: true,
          emissive: "#351070",
          emissiveIntensity: 0.28,
          metalness: 0.23,
          roughness: 0.31,
          clearcoat: 0.55,
          clearcoatRoughness: 0.36,
        });
        const knot = new THREE.Mesh(ribbon, satin);
        knot.rotation.set(0.34, -0.45, -0.17);
        sculpture.add(knot);

        const ellipse = new THREE.EllipseCurve(0, 0, 1.76, 0.68).getPoints(96);
        const orbit = new THREE.BufferGeometry().setFromPoints(ellipse);
        const orbitMaterial = new THREE.LineBasicMaterial({ color: "#b495ff", transparent: true, opacity: 0.46 });
        const firstRing = new THREE.LineLoop(orbit, orbitMaterial);
        firstRing.rotation.set(0.12, 0.15, -0.53);
        firstRing.position.z = 0.84;
        const secondRing = new THREE.LineLoop(orbit, orbitMaterial);
        secondRing.rotation.set(-0.18, 0.24, 0.63);
        secondRing.position.z = -0.85;
        sculpture.add(firstRing, secondRing);
        sculptureGeometries.push(ribbon, orbit);
        sculptureMaterials.push(satin, orbitMaterial);
        scene.add(sculpture);

        const rim = new THREE.DirectionalLight("#b68eff", 3.3);
        rim.position.set(4, 2, -3);
        scene.add(rim, new THREE.HemisphereLight("#f1dcff", "#31204f", 1.4));
      }
      const geometries = [
        new THREE.TorusGeometry(0.83, 0.21, 12, 48),
        new THREE.OctahedronGeometry(1),
        new THREE.IcosahedronGeometry(1),
      ];
      const edges = geometries.map(geometry => new THREE.WireframeGeometry(geometry));
      const objects = shapes.map((shape, index) => {
        const variant = index % geometries.length;
        const solid = new THREE.MeshPhongMaterial({ color: shape.color, shininess: 36, transparent: true, opacity: 0.08, depthWrite: false });
        const wire = new THREE.LineBasicMaterial({ color: shape.color, transparent: true, opacity: variant === 0 ? 0.13 : 0.23 });
        const group = new THREE.Group();
        group.scale.setScalar(shape.size);
        group.add(new THREE.Mesh(geometries[variant], solid), new THREE.LineSegments(edges[variant], wire));
        scene.add(group);
        return { group, solid, wire, shape };
      });
      const light = new THREE.DirectionalLight(0xf3cbff, 2.4);
      light.position.set(-2, 4, 5);
      scene.add(light, new THREE.AmbientLight(0xb38bff, 1.3));

      const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const start = performance.now();
      let frame = 0;
      let contextLost = false;

      const render = (progress: number) => {
        const settle = Math.sin(progress * Math.PI / 2);
        if (heroArt) {
          const viewport = canvas.getBoundingClientRect();
          const art = heroArt.getBoundingClientRect();
          sculpture.visible = art.width > 0 && art.height > 0 && art.bottom > 0 && art.top < viewport.height;
          if (sculpture.visible) {
            const x = art.left - viewport.left + art.width / 2;
            const y = art.top - viewport.top + art.height / 2;
            sculpture.position.set((2 * x - viewport.width) / viewport.height, 1 - 2 * y / viewport.height, 1);
            sculpture.scale.setScalar(Math.min(art.width, art.height) / (viewport.height * 1.82));
            sculpture.rotation.set(0.04, (1 - settle) * -0.34, (1 - settle) * 0.24);
          }
        }
        objects.forEach(({ group, shape }, index) => {
          const direction = index % 2 === 0 ? 1 : -1;
          group.position.y = shape.y + (settle - 1) * 0.13 * direction;
          group.rotation.set(0.45 + index * 0.28 + settle * 0.36, index * 0.42 + direction * settle * 0.65, index * 0.3);
        });
        renderer.render(scene, camera);
      };

      const tick = (now: number) => {
        frame = 0;
        if (contextLost || document.hidden) return;
        const progress = motion.matches ? 1 : Math.min((now - start) / entranceDuration, 1);
        render(progress);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };

      const refresh = () => {
        cancelAnimationFrame(frame);
        tick(performance.now());
      };

      const onScroll = () => {
        if (!frame && !contextLost && !document.hidden) frame = requestAnimationFrame(tick);
      };

      const resize = () => {
        const { width, height } = canvas.getBoundingClientRect();
        if (contextLost || !width || !height) return;
        const aspect = width / height;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setSize(width, height, false);
        camera.left = -aspect;
        camera.right = aspect;
        camera.updateProjectionMatrix();
        objects.forEach(({ group, shape }) => {
          group.position.x = shape.x * aspect;
          group.scale.setScalar(shape.size * Math.min(1, aspect * 1.35));
        });
        refresh();
      };

      const onLost = (event: Event) => {
        event.preventDefault();
        contextLost = true;
        cancelAnimationFrame(frame);
        frame = 0;
        heroArt?.removeAttribute("data-hero-art-ready");
      };
      const onRestored = () => {
        contextLost = false;
        resize();
        heroArt?.setAttribute("data-hero-art-ready", "");
      };

      const observer = new ResizeObserver(resize);
      observer.observe(canvas);
      if (heroArt) {
        observer.observe(heroArt);
        window.addEventListener("scroll", onScroll, { passive: true });
        heroArt.setAttribute("data-hero-art-ready", "");
      }
      motion.addEventListener("change", refresh);
      document.addEventListener("visibilitychange", refresh);
      canvas.addEventListener("webglcontextlost", onLost);
      canvas.addEventListener("webglcontextrestored", onRestored);
      resize();

      cleanup = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        motion.removeEventListener("change", refresh);
        document.removeEventListener("visibilitychange", refresh);
        canvas.removeEventListener("webglcontextlost", onLost);
        canvas.removeEventListener("webglcontextrestored", onRestored);
        window.removeEventListener("scroll", onScroll);
        heroArt?.removeAttribute("data-hero-art-ready");
        for (const geometry of [...geometries, ...edges, ...sculptureGeometries]) geometry.dispose();
        for (const material of sculptureMaterials) material.dispose();
        for (const { solid, wire } of objects) {
          solid.dispose();
          wire.dispose();
        }
        renderer.dispose();
      };
    }

    void initialize(canvas);
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-scene" aria-hidden="true" />;
}
