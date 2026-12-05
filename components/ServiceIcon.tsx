import { Camera, Globe, LayoutTemplate, Search, Share2, Sparkles, Target } from "lucide-react";

const map = {
  share: Share2,
  camera: Camera,
  search: Search,
  target: Target,
  globe: Globe,
  layout: LayoutTemplate,
  spark: Sparkles,
};

export default function ServiceIcon({ name, className = "size-5" }: { name: keyof typeof map; className?: string }) {
  const Icon = map[name];
  return <Icon className={className} />;
}
