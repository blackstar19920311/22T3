export const LANGUAGES = [
  { value: 'hu-HU', label: 'Magyar (hu-HU)' },
  { value: 'en-US', label: 'English (en-US)' },
  { value: 'en-GB', label: 'English UK (en-GB)' },
  { value: 'de-DE', label: 'Deutsch (de-DE)' },
  { value: 'sk-SK', label: 'Slovenčina (sk-SK)' },
  { value: 'ro-RO', label: 'Română (ro-RO)' },
  { value: 'fr-FR', label: 'Français (fr-FR)' },
  { value: 'es-ES', label: 'Español (es-ES)' }
]

export const TIMEZONES = [
  { value: 'Central European Standard Time', label: 'Budapest, Bécs, Prága (UTC+01:00)' },
  { value: 'GMT Standard Time', label: 'London, Dublin (UTC+00:00)' },
  { value: 'W. Europe Standard Time', label: 'Berlin, Amszterdam (UTC+01:00)' },
  { value: 'E. Europe Standard Time', label: 'Bukarest, Athén (UTC+02:00)' },
  { value: 'Russian Standard Time', label: 'Moszkva (UTC+03:00)' },
  { value: 'Eastern Standard Time', label: 'New York (UTC-05:00)' },
  { value: 'Central Standard Time', label: 'Chicago (UTC-06:00)' },
  { value: 'Pacific Standard Time', label: 'Los Angeles (UTC-08:00)' }
]

export const PARTITION_LAYOUTS = {
  none: [],
  auto: [
    { key: 'system', cls: 'seg-system', width: 7, size: '600 MB' },
    { key: 'windows', cls: 'seg-windows', width: 86, size: 'Rest' },
    { key: 'recovery', cls: 'seg-recovery', width: 7, size: '750 MB' }
  ],
  autocd: [
    { key: 'system', cls: 'seg-system', width: 6, size: '600 MB' },
    { key: 'windows', cls: 'seg-windows', width: 46, size: '50%' },
    { key: 'data', cls: 'seg-data', width: 42, size: '50%' },
    { key: 'recovery', cls: 'seg-recovery', width: 6, size: '750 MB' }
  ]
}
