import type { ReactNode } from "react";
import {
  Video,
  Image,
  Wand2,
  Clapperboard,
  UserRound,
  Sparkles,
  Camera,
  Bot,
} from "lucide-react";

export interface ToolItem {
  id: string;
  title: string;
  desc: string;
  status: "available" | "coming-soon";
  link: string;
  icon: ReactNode;
}

export const tools: ToolItem[] = [
  {
    id: "ai-video-generator",
    title: "AI Video Generator",
    desc: "Create cinematic AI videos from simple text prompts.",
    status: "available",
    link: "/video",
    icon: <Video className="h-5 w-5" />,
  },
  {
    id: "ai-image-generator",
    title: "AI Image Generator",
    desc: "Generate high-quality images in seconds with AI.",
    status: "available",
    link: "/image",
    icon: <Image className="h-5 w-5" />,
  },
  {
    id: "text-to-video",
    title: "Text-to-Video",
    desc: "Turn written ideas into engaging AI-powered videos.",
    status: "available",
    link: "/text-to-video",
    icon: <Wand2 className="h-5 w-5" />,
  },
  {
    id: "image-to-video",
    title: "Image-to-Video",
    desc: "Animate your images into smooth, dynamic videos.",
    status: "available",
    link: "/image-to-video",
    icon: <Clapperboard className="h-5 w-5" />,
  },
  {
    id: "talking-avatar",
    title: "Talking Avatar",
    desc: "Build realistic AI avatars with natural speech.",
    status: "available",
    link: "/avatar",
    icon: <UserRound className="h-5 w-5" />,
  },
  {
    id: "youtube-shorts",
    title: "YouTube Shorts",
    desc: "Create short-form videos optimized for YouTube.",
    status: "coming-soon",
    link: "/youtube-shorts",
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    id: "instagram-reels",
    title: "Instagram Reels",
    desc: "Design engaging Instagram Reels with AI assistance.",
    status: "coming-soon",
    link: "/instagram-reels",
    icon: <Camera className="h-5 w-5" />,
  },
  {
    id: "ai-voice-generator",
    title: "AI Voice Generator",
    desc: "Generate realistic AI voices for any project.",
    status: "coming-soon",
    link: "/ai-voice-generator",
    icon: <Bot className="h-5 w-5" />,
  },
];