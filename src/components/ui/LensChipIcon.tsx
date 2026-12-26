import {
  BookOpen,
  Car,
  Clock,
  Eye,
  Feather,
  Frame,
  Lamp,
  Layers,
  Monitor,
  Moon,
  Route,
  ShieldCheck,
  Sparkles,
  Sun,
  UserRound,
  Waves,
  type LucideIcon,
} from 'lucide-react'
import type { LensChipIcon } from '../../content/site'

/** Ready-made Lucide icon for each lens fact chip. */
const ICONS: Record<LensChipIcon, LucideIcon> = {
  screen: Monitor,
  book: BookOpen,
  eye: Eye,
  lamp: Lamp,
  moon: Moon,
  sun: Sun,
  route: Route,
  clock: Clock,
  spark: Sparkles,
  road: Car,
  wave: Waves,
  shield: ShieldCheck,
  layers: Layers,
  user: UserRound,
  line: Frame,
  comfort: Feather,
}

/** Small line icon inside a floating lens fact chip. */
export function LensChipIconGlyph({ name }: { name: LensChipIcon }) {
  const Icon = ICONS[name] ?? Eye
  return <Icon strokeWidth={1.8} aria-hidden="true" />
}
