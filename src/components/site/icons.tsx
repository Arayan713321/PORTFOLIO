import {
  Bot,
  FlaskConical,
  LayoutTemplate,
  MessagesSquare,
  Server,
  Wrench,
  Briefcase,
  Code,
  Facebook,
  Github,
  Globe,
  GraduationCap,
  Instagram,
  Linkedin,
  ShoppingBag,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import type { JourneyIcon, ProjectIcon, SkillIcon, SocialKey } from "@/data/site";

function WhatsApp({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      <path
        strokeWidth={1.6}
        d="M9.3 8.2c-.5.3-.8.9-.6 1.6.6 2.3 2.5 4.2 4.8 4.8.7.2 1.3-.1 1.6-.6l.3-.6-1.6-1-.8.7c-.9-.4-1.7-1.2-2.1-2.1l.7-.8-1-1.6Z"
      />
    </svg>
  );
}

const social: Record<Exclude<SocialKey, "whatsapp">, LucideIcon> = {
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
  facebook: Facebook,
};

export function SocialIcon({ name, className }: { name: SocialKey; className?: string }) {
  if (name === "whatsapp") return <WhatsApp {...(className ? { className } : {})} />;
  const Icon = social[name];
  return <Icon aria-hidden className={className} />;
}

export const journeyIcons: Record<JourneyIcon, LucideIcon> = {
  study: GraduationCap,
  mobile: Smartphone,
  freelance: Briefcase,
  store: ShoppingBag,
  web: Code,
  next: Sparkles,
};

/** Picks an icon from a site's category text. */
export function SiteIcon({ category, className }: { category: string; className?: string }) {
  const Icon = category.includes("Shopify")
    ? ShoppingBag
    : category.includes("Freelance")
      ? Briefcase
      : Globe;
  return <Icon aria-hidden className={className} />;
}

export const projectIcons: Record<ProjectIcon, LucideIcon> = {
  ai: Bot,
  chat: MessagesSquare,
  prototype: FlaskConical,
  mobile: Smartphone,
};

export const skillIcons: Record<SkillIcon, LucideIcon> = {
  store: ShoppingBag,
  frontend: LayoutTemplate,
  backend: Server,
  mobile: Smartphone,
  ai: Sparkles,
  tools: Wrench,
};
