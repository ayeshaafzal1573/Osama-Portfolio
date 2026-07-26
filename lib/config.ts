// lib/config.ts

export interface ThemeColors {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  accentColor: string;
}

export interface ThemeConfig {
  light: ThemeColors;
  dark: ThemeColors;
}

export interface HeroConfig {
  name: string;
  title: string;
  subtitle: string;
  roles: string[];
  description: string;
  ctaText: string;
  profileImage: string;
  backgroundImage: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  skills: string[];
}

export interface SkillItem {
  name: string;
  level: number;
  icon: string;
}

export interface AboutConfig {
  description: string;
  timeline: TimelineItem[];
  skills: SkillItem[];
}

export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface ContactConfig {
  email: string;
  phone: string;
  address: string;
  heading: string;
  subtitle: string;
}

export interface NavbarConfig {
  brandName: string;
}

export interface FooterConfig {
  text: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  gallery: string[];
  video?: string;
  videoUrl?: string;
  category?: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export interface PortfolioConfig {
  theme: ThemeConfig;
  profile: Record<string, any>;
  hero: HeroConfig;
  about: AboutConfig;
  skills: any[];
  experience: any[];
  services: any[];
  contact: ContactConfig;
  navbar: NavbarConfig;
  footer: FooterConfig;
  socialLinks: SocialLink[];
  testimonials: any[];
  projects: Project[];
}

const LOCAL_STORAGE_KEY = "portfolio-config";

export async function loadConfig(): Promise<PortfolioConfig> {
  let storedConfig: Partial<PortfolioConfig> = {};
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      try {
        storedConfig = JSON.parse(stored);
      } catch (e) {
        console.error("Failed to parse stored config", e);
      }
    }
  }

  const resp = await fetch("/api/config");
  if (!resp.ok) {
    throw new Error(`Failed to load config: ${resp.status}`);
  }
  const serverConfig = (await resp.json()) as PortfolioConfig;

  let mergedConfig = deepMerge(serverConfig, storedConfig);
  mergedConfig.theme = serverConfig.theme;

  if (mergedConfig.theme && !mergedConfig.theme.light) {
    const oldTheme = mergedConfig.theme as any;
    mergedConfig.theme = {
      light: {
        primaryColor: oldTheme.primaryColor || "#E60000",
        secondaryColor: oldTheme.secondaryColor || "#990000",
        backgroundColor: "#FFFFFF",
        textColor: "#000000",
        accentColor: oldTheme.accentColor || "#FF0000",
      },
      dark: {
        primaryColor: oldTheme.primaryColor || "#E60000",
        secondaryColor: oldTheme.secondaryColor || "#990000",
        backgroundColor: "#0A0A0A",
        textColor: "#F3F4F6",
        accentColor: oldTheme.accentColor || "#FF0000",
      }
    };
  }

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(mergedConfig));
    } catch (e) {
      console.warn("Failed to save config to localStorage (quota exceeded):", e);
    }
  }
  return mergedConfig as PortfolioConfig;
}

function deepMerge(target: any, source: any) {
  const isObject = (obj: any) => obj && typeof obj === 'object' && !Array.isArray(obj);

  if (!isObject(target) || !isObject(source)) {
    return source !== undefined ? source : target;
  }

  const output = { ...target };
  Object.keys(source).forEach(key => {
    if (isObject(source[key])) {
      if (!(key in target)) {
        Object.assign(output, { [key]: source[key] });
      } else {
        output[key] = deepMerge(target[key], source[key]);
      }
    } else {
      output[key] = source[key];
    }
  });
  return output;
}

export async function saveContactSubmission(
  data: Omit<ContactMessage, "submittedAt">
): Promise<boolean> {
  try {
    const resp = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return resp.ok;
  } catch {
    return false;
  }
}

export function saveConfig(config: PortfolioConfig): boolean {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(config));
    } catch (e) {
      console.error("Failed to save config to localStorage:", e);
      return false;
    }
    window.dispatchEvent(new Event("portfolioConfigUpdated"));
  }

  if (typeof window !== "undefined") {
    fetch("/api/config", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(config),
    }).catch(e => console.error("Failed to save to Supabase", e));
  }
  return true;
}
