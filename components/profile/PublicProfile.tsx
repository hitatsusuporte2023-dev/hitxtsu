"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import * as THREE from "three";
import { ProfileSettings } from "@/types/profile";

export function PublicProfile({ settings }: { settings: ProfileSettings }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [muted, setMuted] = useState(true);
  const startAt = useRef<number>(Date.now());

  const mediaStyle = useMemo(
    () => ({
      opacity: settings.theme.backgroundOpacity,
      filter: `blur(${settings.theme.backgroundBlur}px)`
    }),
    [settings.theme.backgroundBlur, settings.theme.backgroundOpacity]
  );

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    gsap.fromTo(
      card,
      { y: 35, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
    );
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
    camera.position.z = 2.6;

    const geometry = new THREE.IcosahedronGeometry(0.8, 2);
    const material = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#ff3b5f"),
      roughness: 0.2,
      metalness: 0.4,
      transparent: true,
      opacity: 0.52,
      transmission: 0.65
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const wire = new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry),
      new THREE.LineBasicMaterial({ color: 0xff6b82, transparent: true, opacity: 0.64 })
    );
    scene.add(wire);

    const light = new THREE.PointLight(0xff4465, 2.1);
    light.position.set(2, 2, 3);
    scene.add(light);

    const ambient = new THREE.AmbientLight(0x551122, 1.1);
    scene.add(ambient);

    let raf = 0;
    const animate = () => {
      mesh.rotation.x += 0.003;
      mesh.rotation.y += 0.004;
      wire.rotation.x = mesh.rotation.x;
      wire.rotation.y = mesh.rotation.y;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };

    animate();

    const onResize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  useEffect(() => {
    const payload = {
      username: settings.username,
      referrer: typeof document !== "undefined" ? document.referrer : "",
      durationSeconds: 0
    };

    fetch("/api/track-view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).catch(() => undefined);

    const sendDuration = () => {
      const durationSeconds = Math.round((Date.now() - startAt.current) / 1000);
      navigator.sendBeacon(
        "/api/track-view",
        JSON.stringify({
          username: settings.username,
          referrer: document.referrer || "",
          durationSeconds
        })
      );
    };

    window.addEventListener("beforeunload", sendDuration);
    return () => {
      sendDuration();
      window.removeEventListener("beforeunload", sendDuration);
    };
  }, [settings.username]);

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-8">
      {settings.theme.backgroundUrl && settings.theme.backgroundType === "video" ? (
        <video className="pointer-events-none fixed inset-0 -z-20 h-full w-full object-cover" src={settings.theme.backgroundUrl} autoPlay muted loop playsInline style={mediaStyle} />
      ) : null}

      {settings.theme.backgroundUrl && settings.theme.backgroundType === "image" ? (
        <img className="pointer-events-none fixed inset-0 -z-20 h-full w-full object-cover" src={settings.theme.backgroundUrl} alt="background" style={mediaStyle} />
      ) : null}

      <div className="pointer-events-none fixed inset-0 -z-10" style={{ backgroundColor: settings.theme.overlayColor, opacity: 0.7 }} />
      <canvas ref={canvasRef} className="pointer-events-none fixed bottom-0 right-0 z-0 h-[42vh] w-[42vh] opacity-90 md:h-[52vh] md:w-[52vh]" />

      {settings.audio.trackUrl ? (
        <audio src={settings.audio.trackUrl} autoPlay={settings.audio.autoplay} muted={muted} loop={settings.audio.loop} controls className="fixed left-4 top-4 z-20" />
      ) : null}

      {settings.audio.trackUrl ? (
        <button onClick={() => setMuted((prev) => !prev)} className="fixed left-4 top-20 z-20 rounded-xl border border-rose-300/30 bg-black/45 px-3 py-2 text-xs uppercase tracking-[0.14em]">
          {muted ? "Ativar som" : "Mutar"}
        </button>
      ) : null}

      <motion.div
        ref={cardRef}
        className="glass relative z-10 mx-auto mt-20 w-full max-w-3xl rounded-[2rem] border border-rose-300/35 p-8"
        style={{
          boxShadow: `0 0 ${20 + settings.theme.glowIntensity}px rgba(255,46,85,0.36)`,
          backdropFilter: `blur(${Math.max(8, settings.effects.blur)}px)`
        }}
      >
        <p className="text-xs uppercase tracking-[0.35em] text-rose-100/70">{settings.status_text}</p>
        <h1 className="mt-3 text-4xl font-bold uppercase tracking-[0.2em] text-white md:text-6xl">{settings.nickname}</h1>
        <p className="mt-3 text-rose-100/90">{settings.description}</p>
        <p className="mt-2 text-sm uppercase tracking-[0.2em] text-rose-200/80">{settings.location}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {settings.badges.map((badge) => (
            <span key={badge} className="rounded-full border border-rose-300/40 bg-rose-500/20 px-3 py-1 text-xs uppercase tracking-[0.15em]">
              {badge}
            </span>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {settings.social_links.filter((social) => social.url).map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-rose-300/35 bg-black/25 px-3 py-2 text-center text-xs uppercase tracking-[0.16em] hover:bg-rose-500/25"
            >
              {social.label}
            </a>
          ))}
        </div>
      </motion.div>
    </main>
  );
}
