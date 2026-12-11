import { Palette, Printer, Globe, Cpu, Video, Sparkles } from 'lucide-react';

const ICON_MAP = {
  Palette,
  Printer,
  Globe,
  Cpu,
  Video,
};

export default function ServiceIcon({ name, className = 'w-6 h-6' }) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}
