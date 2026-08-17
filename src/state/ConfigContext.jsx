import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { BLOATWARE, RECOMMENDED_BLOATWARE } from '../data/bloatware.js'

export const DEFAULT_CONFIG = {
  preset: 'vanilla',
  computerName: 'WIN11-PC',
  language: 'hu-HU',
  timezone: 'Central European Standard Time',
  partition: 'none',
  bypass: { tpm: false, secureBoot: false, ramDiskCpu: false, nro: false },
  wifi: { enabled: false, ssid: '', password: '' },
  user: { name: '', password: '', autoLogon: false, neverExpires: false },
  personalization: { darkMode: false, fileExt: false, hiddenFiles: false, oemStart: false },
  privacy: { telemetry: false, edge: false, uac: false },
  performance: { fastStartup: false, sleep: false, mouseAccel: false },
  bloatware: [],
  scripts: {
    winget: false,
    wingetApps: '',
    office: false,
    officeKey: '',
    pcManager: false,
    domain: false,
    domainName: '',
    domainUser: '',
    domainPassword: ''
  }
}

const clone = (value) => JSON.parse(JSON.stringify(value))

function buildPreset(id, current) {
  const next = clone(DEFAULT_CONFIG)
  next.preset = id
  // Identity-style values the user already typed are never thrown away by a preset.
  next.computerName = current.computerName
  next.language = current.language
  next.timezone = current.timezone
  next.partition = current.partition
  next.user.name = current.user.name
  next.user.password = current.user.password
  next.wifi = clone(current.wifi)
  next.scripts.officeKey = current.scripts.officeKey
  next.scripts.wingetApps = current.scripts.wingetApps

  if (id === 'recommended') {
    next.bypass = { tpm: true, secureBoot: true, ramDiskCpu: true, nro: true }
    next.personalization = { darkMode: true, fileExt: true, hiddenFiles: false, oemStart: true }
    next.privacy = { telemetry: true, edge: true, uac: false }
    next.performance = { fastStartup: true, sleep: false, mouseAccel: true }
    next.bloatware = [...RECOMMENDED_BLOATWARE]
  }

  if (id === 'maximal') {
    next.bypass = { tpm: true, secureBoot: true, ramDiskCpu: true, nro: true }
    next.personalization = { darkMode: true, fileExt: true, hiddenFiles: true, oemStart: true }
    next.privacy = { telemetry: true, edge: true, uac: true }
    next.performance = { fastStartup: true, sleep: true, mouseAccel: true }
    next.bloatware = BLOATWARE.map((app) => app.id)
    next.scripts.pcManager = true
  }

  return next
}

const ConfigContext = createContext(null)

export function ConfigProvider({ children }) {
  const [config, setConfig] = useState(() => clone(DEFAULT_CONFIG))

  const setField = useCallback((key, value) => {
    setConfig((prev) => ({ ...prev, [key]: value }))
  }, [])

  const setGroupField = useCallback((group, key, value) => {
    setConfig((prev) => ({ ...prev, [group]: { ...prev[group], [key]: value } }))
  }, [])

  const toggleGroupField = useCallback((group, key) => {
    setConfig((prev) => ({ ...prev, [group]: { ...prev[group], [key]: !prev[group][key] } }))
  }, [])

  const toggleBloatware = useCallback((id) => {
    setConfig((prev) => ({
      ...prev,
      bloatware: prev.bloatware.includes(id)
        ? prev.bloatware.filter((item) => item !== id)
        : [...prev.bloatware, id]
    }))
  }, [])

  const setAllBloatware = useCallback((selected) => {
    setConfig((prev) => ({ ...prev, bloatware: selected ? BLOATWARE.map((app) => app.id) : [] }))
  }, [])

  const applyPreset = useCallback((id) => {
    setConfig((prev) => buildPreset(id, prev))
  }, [])

  const resetConfig = useCallback(() => setConfig(clone(DEFAULT_CONFIG)), [])

  const value = useMemo(
    () => ({
      config,
      setField,
      setGroupField,
      toggleGroupField,
      toggleBloatware,
      setAllBloatware,
      applyPreset,
      resetConfig
    }),
    [
      config,
      setField,
      setGroupField,
      toggleGroupField,
      toggleBloatware,
      setAllBloatware,
      applyPreset,
      resetConfig
    ]
  )

  return <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>
}

export function useConfig() {
  const ctx = useContext(ConfigContext)
  if (!ctx) throw new Error('useConfig must be used inside ConfigProvider')
  return ctx
}
