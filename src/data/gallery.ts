// Real Photos from src/images/
import portraitPhoto1 from "@/images/IMG_20251228_142708_149.webp";
import portraitPhoto2 from "@/images/IMG_20251027_175226569_HDR.jpg";
import portraitPhoto3 from "@/images/IMG_20251125_144407547_HDR.jpg";
import syntrixImg from "@/images/syntrix-ai-preview.png";
import tarsImg from "@/images/tars-chat-preview.png";
import truthBeautyImg from "@/images/truth-beauty-preview.png";
import flutterSuiteImg from "@/images/flutter-suite-preview.png";

export const PRIMARY_PORTRAIT = portraitPhoto2;
export const PORTRAIT_PHOTOS = [portraitPhoto2, portraitPhoto1, portraitPhoto3];

export type MediaItem = {
  id: string;
  type: "image" | "video";
  url: string;
  title: string;
  location: string;
  caption?: string;
};

export const GALLERY_ITEMS: MediaItem[] = [
  {
    id: "gallery-item-01",
    type: "image",
    url: portraitPhoto2,
    title: "Portrait & Developer Focus",
    location: "Studio & Engineering Space",
    caption: "Deep work sessions, architecture planning, and interface design.",
  },
  {
    id: "gallery-item-02",
    type: "image",
    url: truthBeautyImg,
    title: "Truth & Beauty USA",
    location: "E-Commerce Deployment",
    caption: "High-performance Shopify storefront built for scalable global commerce.",
  },
  {
    id: "gallery-item-03",
    type: "image",
    url: syntrixImg,
    title: "Syntrix AI Platform",
    location: "AI & Full-Stack System",
    caption: "Full-stack intelligent dashboard and automated agent workflow architecture.",
  },
  {
    id: "gallery-item-04",
    type: "image",
    url: tarsImg,
    title: "TARS Chat Application",
    location: "Realtime Systems",
    caption: "Interactive conversational interface built with modern React and streaming state.",
  },
  {
    id: "gallery-item-05",
    type: "image",
    url: flutterSuiteImg,
    title: "Mobile Suite & Applications",
    location: "Flutter Development",
    caption: "Cross-platform mobile applications with custom animation and state management.",
  },
  {
    id: "gallery-item-06",
    type: "image",
    url: portraitPhoto1,
    title: "Outdoors & Mountain Hikes",
    location: "Highland Expedition",
    caption: "Exploring scenic mountain trails and nature away from technical screens.",
  },
  {
    id: "gallery-item-07",
    type: "image",
    url: portraitPhoto3,
    title: "Creative Exploration",
    location: "Travel Days",
    caption: "Capturing moments, local architecture, and fresh perspectives across travel journeys.",
  },
];
