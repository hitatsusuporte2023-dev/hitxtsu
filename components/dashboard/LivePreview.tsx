"use client";

import { motion } from "framer-motion";
import { ProfileSettings } from "@/types/profile";

interface Props {
  settings: ProfileSettings;
}

export function LivePreview({ settings }: Props) {
  const mediaUrl = settings.theme.backgroundUrl;
  const isVideo = settings.theme.backgroundType === "video";

  return (
    <div className="relative h-[680px] w-full overflow-hidden rounded-3xl border border-rose-300/30 bg-black shadow-neon">
      {mediaUrl ? (
        isVideo ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={mediaUrl}
            autoPlay
            muted
            loop
            playsInline
            style={{
              opacity: settings.theme.backgroundOpacity,
              filter: `blur(${settings.theme.backgroundBlur}px)`
            }}
          />
        ) : (
          <img
            src={mediaUrl}
            alt="background"
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              opacity: settings.theme.backgroundOpacity,
              filter: `blur(${settings.theme.backgroundBlur}px)`
            }}
          />
        )
      ) : null}

      <div className="absolute inset-0" style={{ backgroundColor: settings.theme.overlayColor, opacity: 0.55 }} />

      <div className="absolute inset-0 p-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mx-auto mt-24 w-full max-w-xl rounded-3xl border border-rose-300/40 p-6 backdrop-blur-xl"
          style={{
            backgroundColor: `rgba(17,8,12,${Math.max(0.2, settings.theme.glassOpacity / 100)})`,
            boxShadow: `0 0 ${24 + settings.theme.glowIntensity}px rgba(255, 46, 85, 0.38)`
          }}
        >
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-rose-200/70">profile preview</p>
            <h2 className="mt-2 text-4xl font-bold uppercase tracking-[0.2em] text-white" style={{ textShadow: `0 0 ${12 + settings.effects.glitch}px rgba(255,61,103,0.8)` }}>
              {settings.nickname}
            </h2>
            <p className="mt-2 text-rose-100/90">{settings.description}</p>
            <p className="mt-1 text-sm uppercase tracking-[0.2em] text-rose-200/75">{settings.location}</p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {settings.badges.map((badge) => (
              <span key={badge} className="rounded-full border border-rose-300/40 bg-rose-500/20 px-3 py-1 text-xs uppercase tracking-[0.16em]">
                {badge}
              </span>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2 text-xs text-rose-100/85 sm:grid-cols-3">
            {settings.social_links.map((social) => (
              <div key={social.label} className="rounded-lg border border-rose-300/25 bg-black/30 p-2 uppercase tracking-[0.14em]">
                {social.label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
