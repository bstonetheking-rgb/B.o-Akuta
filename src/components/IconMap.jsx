import {
  Briefcase,
  Building2,
  Compass,
  FileSignature,
  FileText,
  Gavel,
  Landmark,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react';

const ICONS = {
  Scale,
  ShieldCheck,
  Compass,
  Building2,
  Gavel,
  Landmark,
  Briefcase,
  Users,
  FileSignature,
  FileText,
};

export default function IconMap({ name, className = 'w-5 h-5', strokeWidth = 1.75 }) {
  const IconComponent = ICONS[name] || Scale;
  return <IconComponent className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
