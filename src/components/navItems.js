import {
  Code,
  EyeOff,
  HardDrive,
  Monitor,
  Package,
  Palette,
  ShieldAlert,
  Trash2,
  User,
  Wifi,
  Zap
} from 'lucide-react'

export const NAV_ITEMS = [
  { id: 'presets', icon: Package },
  { id: 'system', icon: Monitor },
  { id: 'partition', icon: HardDrive },
  { id: 'bypass', icon: ShieldAlert },
  { id: 'wifi', icon: Wifi },
  { id: 'user', icon: User },
  { id: 'personalization', icon: Palette },
  { id: 'privacy', icon: EyeOff },
  { id: 'performance', icon: Zap },
  { id: 'bloatware', icon: Trash2 },
  { id: 'scripts', icon: Code }
]

export const iconFor = (id) => NAV_ITEMS.find((item) => item.id === id)?.icon
