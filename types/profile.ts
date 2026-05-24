export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface ProfileSettings {
  id?: string;
  user_id: string;
  username: string;
  nickname: string;
  description: string;
  location: string;
  avatar_url: string;
  banner_url: string;
  status_text: string;
  badges: string[];
  social_links: { label: string; url: string }[];
  theme: {
    backgroundType: "video" | "image";
    backgroundUrl: string;
    backgroundOpacity: number;
    backgroundBlur: number;
    overlayColor: string;
    glowIntensity: number;
    glassOpacity: number;
  };
  audio: {
    trackUrl: string;
    autoplay: boolean;
    volume: number;
    fadeInMs: number;
    loop: boolean;
  };
  effects: {
    particles: number;
    blur: number;
    glitch: number;
    customCursor: boolean;
    nameEffect: "neon" | "wave" | "glitch";
    transparency: number;
  };
  views_count?: number;
  updated_at?: string;
  created_at?: string;
}

export interface ProfileAnalytics {
  id?: string;
  profile_username: string;
  referrer: string | null;
  user_agent: string;
  duration_seconds: number;
  created_at?: string;
}
