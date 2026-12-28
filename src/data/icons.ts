import {
  BadgeCheck,
  Building,
  Bus,
  GraduationCap,
  IndianRupee,
  MessageCircle,
  ScanFace,
  ScrollText,
  Users,
} from '@lucide/astro';

/** One for each area in features.ts */
export const ICONS: Record<string, typeof Bus> = {
  fees: IndianRupee,
  transport: Bus,
  alerts: MessageCircle,
  attendance: ScanFace,
  learning: ScrollText,
  staff: BadgeCheck,
  students: GraduationCap,
  control: Building,
  campus: Users,
};
