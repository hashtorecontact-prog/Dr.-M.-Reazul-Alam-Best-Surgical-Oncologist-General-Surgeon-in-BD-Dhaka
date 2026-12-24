import {
  Activity,
  ClipboardCheck,
  HeartHandshake,
  Layers,
  Microscope,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import type { TreatmentArea } from '../data/treatments';

interface TreatmentIconProps {
  name: TreatmentArea['iconName'];
  className?: string;
}

export function TreatmentIcon({ name, className = 'h-5 w-5' }: TreatmentIconProps) {
  switch (name) {
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'Activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'HeartHandshake':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'Stethoscope':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'Layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'Microscope':
      return <Microscope className={className} aria-hidden="true" />;
    case 'ClipboardCheck':
      return <ClipboardCheck className={className} aria-hidden="true" />;
  }
}
