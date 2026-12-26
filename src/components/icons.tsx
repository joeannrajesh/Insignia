import {
  Camera,
  Flame,
  Fingerprint,
  Network,
  Landmark,
  Siren,
  Radio,
  Building2,
  HeartPulse,
  GraduationCap,
  Store,
  Factory,
  Building,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Clock,
  Users,
  Award,
  Zap,
  Globe,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  camera: Camera,
  flame: Flame,
  fingerprint: Fingerprint,
  network: Network,
  landmark: Landmark,
  siren: Siren,
  radio: Radio,
  building: Building,
  "shield-check": ShieldCheck,
  zap: Zap,
  globe: Globe,
  award: Award,
  "heart-pulse": HeartPulse,
  "graduation-cap": GraduationCap,
  store: Store,
  factory: Factory,
  "building-2": Building2,
  briefcase: Briefcase,
};

export function Icon({
  name,
  className,
  size = 20,
}: {
  name: string;
  className?: string;
  size?: number;
}) {
  const Cmp = iconMap[name];
  if (!Cmp) return null;
  return <Cmp className={className} size={size} />;
}

export {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Clock,
  Users,
  Award,
  Zap,
  Globe,
  CheckCircle2,
  ChevronRight,
};
