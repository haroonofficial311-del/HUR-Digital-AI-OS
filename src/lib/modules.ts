export type ModuleStatus = "planned" | "ready";

export interface AppModule {
  slug: string;
  title: string;
  glyph: string;
  stage: number;
  status: ModuleStatus;
  summary: string;
  needs: string[];
}

export const modules: AppModule[] = [
  { slug: "assistant", title: "AI Assistant", glyph: "AI", stage: 4, status: "planned",
    summary: "Text and voice chat in Urdu, Roman Urdu and English, with conversation history and memory you control.",
    needs: ["An LLM provider key (free tiers available)", "Supabase for saved history"] },
  { slug: "calls", title: "AI Calls", glyph: "CL", stage: 4, status: "planned",
    summary: "Voice and camera sessions with the assistant over WebRTC.",
    needs: ["Microphone and camera permission", "Speech recognition and text-to-speech providers", "A WebRTC signalling service"] },
  { slug: "video", title: "Video Studio", glyph: "VD", stage: 5, status: "planned",
    summary: "Trim, split, merge, crop, resize and export video in 9:16, 16:9 and 1:1.",
    needs: ["FFmpeg (in the browser for short clips)", "A separate worker for long jobs"] },
  { slug: "shorts", title: "Shorts Generator", glyph: "SH", stage: 5, status: "planned",
    summary: "Find strong moments in a long video you own or are authorised to use, then cut vertical Shorts you approve first.",
    needs: ["Uploaded video (protected YouTube URLs are not downloaded)", "Speech recognition and an LLM provider"] },
  { slug: "captions", title: "Caption Studio", glyph: "CP", stage: 6, status: "planned",
    summary: "Automatic subtitles with styling presets, SRT and VTT export, and burned-in captions.",
    needs: ["A speech recognition provider", "FFmpeg for burned-in captions"] },
  { slug: "voiceover", title: "Voiceover Studio", glyph: "VO", stage: 6, status: "planned",
    summary: "Script to speech with multiple voices, speed control and audio export.",
    needs: ["A text-to-speech provider (open-source options planned)"] },
  { slug: "thumbnails", title: "Thumbnail Studio", glyph: "TH", stage: 7, status: "planned",
    summary: "Extract frames, lay out original thumbnails in 16:9, 9:16 or 1:1, and export in HD.",
    needs: ["Uploaded video", "An optional vision provider for concept suggestions"] },
  { slug: "media", title: "Media Manager", glyph: "MD", stage: 7, status: "planned",
    summary: "Uploads, file details, import progress and history for your own media.",
    needs: ["Supabase Storage"] },
  { slug: "trends", title: "Trend Intelligence", glyph: "TR", stage: 8, status: "planned",
    summary: "Real trend research for the US, UK and Canada, always with source and date. Nothing is invented.",
    needs: ["YouTube Data API key", "TikTok and Facebook data only through permitted APIs with credentials"] },
  { slug: "scheduler", title: "Daily Scheduler", glyph: "SC", stage: 9, status: "planned",
    summary: "Daily and weekly plans, reminders and reschedules. Important changes wait for your approval.",
    needs: ["Supabase", "An LLM provider for suggestions"] },
  { slug: "automation", title: "Automation Center", glyph: "AU", stage: 9, status: "planned",
    summary: "Visual workflows with triggers, webhooks, Telegram, email, history and retries.",
    needs: ["Telegram bot token", "An email provider", "Your approval before any message is sent"] },
  { slug: "analytics", title: "Analytics", glyph: "AN", stage: 10, status: "planned",
    summary: "Only real numbers from your own projects and connected accounts.",
    needs: ["Supabase data", "Connected platform accounts for channel stats"] },
  { slug: "settings", title: "Settings", glyph: "ST", stage: 10, status: "planned",
    summary: "Providers, usage limits, memory controls and approvals.",
    needs: ["Supabase Auth"] },
];

export const homeLink = { href: "/", title: "Home", glyph: "HM" };
