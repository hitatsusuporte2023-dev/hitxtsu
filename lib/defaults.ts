import { ProfileSettings } from "@/types/profile";

export const createDefaultSettings = (userId: string, username: string): ProfileSettings => ({
  user_id: userId,
  username,
  nickname: "HITXTSU",
  description: "Cyber anime profile de nova geracao.",
  location: "Fortaleza, CE",
  avatar_url: "",
  banner_url: "",
  status_text: "online",
  badges: ["premium", "cyber", "anime"],
  social_links: [
    { label: "discord", url: "" },
    { label: "instagram", url: "" },
    { label: "spotify", url: "" },
    { label: "steam", url: "" },
    { label: "tiktok", url: "" }
  ],
  theme: {
    backgroundType: "video",
    backgroundUrl: "",
    backgroundOpacity: 0.5,
    backgroundBlur: 2,
    overlayColor: "#20040d",
    glowIntensity: 70,
    glassOpacity: 58
  },
  audio: {
    trackUrl: "",
    autoplay: true,
    volume: 0.35,
    fadeInMs: 1800,
    loop: true
  },
  effects: {
    particles: 80,
    blur: 4,
    glitch: 18,
    customCursor: true,
    nameEffect: "neon",
    transparency: 58
  }
});
