"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* Deterministic PRNG so the network looks identical on every visit. */
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

function dotTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.25, "rgba(255,255,255,0.85)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

type Palette = { node: string; hub: string; line: string; packet: string };

function Network({ count, palette, hubs }: { count: number; palette: Palette; hubs: number }) {
  const group = useRef<THREE.Group>(null);
  const packetRef = useRef<THREE.Points>(null);
  const tex = useMemo(dotTexture, []);

  const { nodePos, hubPos, linePos, edges } = useMemo(() => {
    const r = rng(42);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const th = r() * Math.PI * 2, ph = Math.acos(2 * r() - 1), rad = 2.2 + r() * 2.6;
      pts.push(new THREE.Vector3(Math.sin(ph) * Math.cos(th) * rad * 1.6, Math.cos(ph) * rad * 0.85, Math.sin(ph) * Math.sin(th) * rad));
    }
    const e: [number, number][] = [];
    for (let i = 0; i < pts.length; i++) {
      const near = pts.map((p, j) => [j, p.distanceTo(pts[i])] as const).filter(([j]) => j !== i).sort((a, b) => a[1] - b[1]).slice(0, 3);
      near.forEach(([j, d]) => { if (d < 2.6 && !e.some(([a, b]) => (a === j && b === i))) e.push([i, j]); });
    }
    const lp = new Float32Array(e.length * 6);
    e.forEach(([a, b], k) => { pts[a].toArray(lp, k * 6); pts[b].toArray(lp, k * 6 + 3); });
    const np = new Float32Array(pts.length * 3); pts.forEach((p, i) => p.toArray(np, i * 3));
    const hp = new Float32Array(hubs * 3); for (let i = 0; i < hubs; i++) pts[i * Math.floor(count / hubs)].toArray(hp, i * 3);
    return { nodePos: np, hubPos: hp, linePos: lp, edges: e.map(([a, b]) => [pts[a], pts[b]] as const) };
  }, [count, hubs]);

  const PACKETS = Math.min(36, edges.length);
  const packets = useMemo(() => {
    const r = rng(7);
    return Array.from({ length: PACKETS }, () => ({ edge: Math.floor(r() * edges.length), t: r(), speed: 0.15 + r() * 0.35 }));
  }, [PACKETS, edges.length]);
  const packetPos = useMemo(() => new Float32Array(PACKETS * 3), [PACKETS]);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const g = group.current; if (!g) return;
    g.rotation.y += dt * 0.04;
    // mouse-responsive parallax
    g.rotation.x += (state.pointer.y * 0.18 - g.rotation.x) * 0.04;
    g.position.x += (state.pointer.x * 0.35 - g.position.x) * 0.04;
    const attr = packetRef.current?.geometry.getAttribute("position") as THREE.BufferAttribute | undefined;
    if (!attr) return;
    packets.forEach((p, i) => {
      p.t += dt * p.speed;
      if (p.t > 1) { p.t = 0; p.edge = (p.edge * 7 + 13) % edges.length; }
      const [a, b] = edges[p.edge];
      tmp.lerpVectors(a, b, p.t).toArray(attr.array as Float32Array, i * 3);
    });
    attr.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[linePos, 3]} /></bufferGeometry>
        <lineBasicMaterial color={palette.line} transparent opacity={0.22} depthWrite={false} />
      </lineSegments>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[nodePos, 3]} /></bufferGeometry>
        <pointsMaterial map={tex} color={palette.node} size={0.09} sizeAttenuation transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[hubPos, 3]} /></bufferGeometry>
        <pointsMaterial map={tex} color={palette.hub} size={0.32} sizeAttenuation transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <points ref={packetRef}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[packetPos, 3]} /></bufferGeometry>
        <pointsMaterial map={tex} color={palette.packet} size={0.14} sizeAttenuation transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
    </group>
  );
}

/** Full-bleed WebGL network. Pauses rendering when scrolled out of view. */
export default function NetworkScene({ light = false, count = 90 }: { light?: boolean; count?: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (!wrap.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);
  const palette: Palette = light
    ? { node: "#1d4ed8", hub: "#0891b2", line: "#334155", packet: "#0e7490" }
    : { node: "#60a5fa", hub: "#22d3ee", line: "#7aa2e0", packet: "#a5f3fc" };
  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden>
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 8.5], fov: 55 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        style={{ background: "transparent" }}
        // The hero content sits above; let the window drive pointer parallax.
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
      >
        <Network count={count} palette={palette} hubs={6} />
      </Canvas>
    </div>
  );
}
