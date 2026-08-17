import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const dict = {
  hu: {
    header: {
      title: 'Windows 11 Autounattend Generátor',
      subtitle: 'Válaszfájl összeállítás Windows 11 25H2 telepítéshez'
    },
    nav: {
      label: 'Szekciók',
      presets: 'Előbeállítások',
      system: 'Rendszer',
      partition: 'Particionálás',
      bypass: 'Követelmények megkerulése',
      wifi: 'Wi-Fi',
      user: 'Felhasználó',
      personalization: 'Személyre szabás',
      privacy: 'Adatvédelem',
      performance: 'Teljesítmény',
      bloatware: 'Bloatware eltávolítás',
      scripts: 'Egyéni szkriptek'
    },
    manual: {
      title: 'Használati útmutató',
      steps: [
        'Válassz egy előbeállítást, majd finomhangold a szekciókat.',
        'Kattints az „XML Generálása” gombra, a kód a jobb oldali panelen jelenik meg.',
        'Töltsd le a fájlt, és másold az autounattend.xml néven a telepítő USB gyökerébe.'
      ],
      note: 'A telepítő automatikusan beolvassa a válaszfájlt, így a Windows 11 25H2 telepítés végig kérdés nélkül lefut.'
    },
    presets: {
      desc: 'Kiindulási csomag. Bármelyik beállítás utána szabadon módosítható.',
      vanilla: { name: 'Alap (Vanilla)', desc: 'Csak a telepítés automatizálása, semmilyen extra tweak.' },
      recommended: {
        name: 'Ajánlott (Optimalizált)',
        desc: 'Kiegyensúlyozott: hardverellenőrzés kihagyása, adatvédelem és alap tisztítás.'
      },
      maximal: { name: 'Teljes (Maximalista)', desc: 'Minden tweak bekapcsolva és a teljes bloatware lista kijelölve.' }
    },
    system: {
      desc: 'A telepítés alapadatai.',
      computerName: 'Számítógép neve',
      computerNameHint: 'Maximum 15 karakter, szóköz nélkül.',
      language: 'Nyelv',
      timezone: 'Időzóna'
    },
    partition: {
      desc: 'Határozd meg, mit tegyen a telepítő a céllemezzel.',
      mode: 'Particionálási mód',
      none: 'Ne módosítsa',
      auto: 'Auto (1 lemez, Wipe)',
      autocd: 'AutoCD (C: és D: meghajtó, Wipe)',
      seg: { system: 'System', windows: 'Windows (C:)', data: 'Adat (D:)', recovery: 'Recovery' },
      idle: 'A meglévő partíciós kiosztás változatlan marad, a telepítő kérdezni fog.',
      warning: 'FIGYELEM: Ez a művelet a teljes lemezt törli (CLEAN ALL).'
    },
    bypass: {
      desc: 'Nem támogatott hardveren történő telepítéshez.',
      tpm: 'TPM 2.0 megkerulése',
      secureBoot: 'SecureBoot megkerulése',
      ramDiskCpu: 'RAM/Disk/CPU check megkerulése',
      nro: 'Kötelező online fiók megkerulése (BypassNRO)'
    },
    wifi: {
      desc: 'A telepítés után automatikusan csatlakozó hálózat.',
      enable: 'Automatikus Wi-Fi csatlakozás beállítása',
      ssid: 'SSID (Hálózat neve)',
      password: 'Jelszó',
      hint: 'A jelszó szándékosan látható, hogy elkerüld az elgépelést.'
    },
    user: {
      desc: 'A helyi fiók, amit a telepítő létrehoz.',
      username: 'Felhasználónév',
      password: 'Jelszó',
      autoLogon: 'Automatikus bejelentkezés',
      neverExpires: 'Jelszó sosem jár le'
    },
    personalization: {
      desc: 'Első bejelentkezéskor alkalmazott megjelenési beállítások.',
      darkMode: 'Sötét mód bekapcsolása a Windowson',
      fileExt: 'Fájlkiterjesztések megjelenítése',
      hiddenFiles: 'Rejtett fájlok megjelenítése',
      oemStart: 'Start menü OEM ikonok takárítása'
    },
    privacy: {
      desc: 'Adatgyűjtés és zavaró elemek kikapcsolása.',
      telemetry: 'Telemetria letiltása',
      edge: 'Edge üdvözlőképernyő letiltása',
      uac: 'UAC (Fiókfelügyelet) teljes letiltása'
    },
    performance: {
      desc: 'Rendszerszintű finomhangolás.',
      fastStartup: 'Gyorsindítás (Fast Startup) letiltása',
      sleep: 'Alvás/Hibernálás letiltása',
      mouseAccel: 'Egérgyorsítás letiltása'
    },
    bloatware: {
      desc: 'A kijelölt csomagokat a telepítő eltávolítja az első indítás után.',
      selectAll: 'Összes kijelölése',
      clear: 'Kijelölés törlése',
      count: 'kijelölve'
    },
    scripts: {
      desc: 'Telepítés után futtatott extrák.',
      winget: 'Alkalmazások telepítése Winget segítségével',
      wingetLabel: 'Winget App ID-k',
      wingetHint: 'Soronként egy azonosító.',
      office: 'Office 2021 telepítése',
      officeKey: 'Termékkulcs',
      pcManager: 'Microsoft PC Manager telepítése',
      domain: 'Tartományba léptetés (Domain Join)',
      domainName: 'Domain név',
      domainUser: 'Admin fióknév',
      domainPassword: 'Jelszó'
    },
    action: { reset: 'Visszaállítás', generate: 'XML Generálása' },
    preview: {
      copy: 'Másolás',
      download: 'Letöltés',
      lines: 'sor',
      target: 'Windows 11 25H2'
    },
    toast: {
      successTitle: 'Kész',
      errorTitle: 'Hiba',
      generated: 'Az autounattend.xml előnézete frissítve.',
      generateError: 'Adj meg felhasználónevet a generálás előtt.',
      copied: 'XML a vágólapra másolva.',
      copyError: 'A vágólapra másolás nem sikerült.',
      downloaded: 'autounattend.xml letöltve.',
      reset: 'Minden beállítás visszaállítva.'
    },
    langSwitch: 'Nyelv'
  },
  en: {
    header: {
      title: 'Windows 11 Autounattend Generator',
      subtitle: 'Answer file builder for Windows 11 25H2 deployments'
    },
    nav: {
      label: 'Sections',
      presets: 'Presets',
      system: 'System',
      partition: 'Partitioning',
      bypass: 'Requirement bypass',
      wifi: 'Wi-Fi',
      user: 'User',
      personalization: 'Personalization',
      privacy: 'Privacy',
      performance: 'Performance',
      bloatware: 'Bloatware removal',
      scripts: 'Custom scripts'
    },
    manual: {
      title: 'User manual',
      steps: [
        'Pick a preset, then fine-tune the sections below.',
        'Hit “Generate XML”, the code shows up in the panel on the right.',
        'Download the file and drop it in the root of your install USB as autounattend.xml.'
      ],
      note: 'Windows Setup picks up the answer file automatically, so the 25H2 install runs start to finish without prompts.'
    },
    presets: {
      desc: 'A starting point. Everything stays editable afterwards.',
      vanilla: { name: 'Vanilla', desc: 'Automates setup only, no extra tweaks.' },
      recommended: {
        name: 'Recommended (Optimized)',
        desc: 'Balanced: hardware checks skipped, privacy locked down, light cleanup.'
      },
      maximal: { name: 'Maximal', desc: 'Every tweak enabled and the full bloatware list selected.' }
    },
    system: {
      desc: 'Core install details.',
      computerName: 'Computer name',
      computerNameHint: 'Up to 15 characters, no spaces.',
      language: 'Language',
      timezone: 'Time zone'
    },
    partition: {
      desc: 'Decide what Setup does with the target disk.',
      mode: 'Partitioning mode',
      none: 'Do not modify',
      auto: 'Auto (1 disk, wipe)',
      autocd: 'AutoCD (C: and D: drive, wipe)',
      seg: { system: 'System', windows: 'Windows (C:)', data: 'Data (D:)', recovery: 'Recovery' },
      idle: 'The existing layout is kept and Setup will ask what to do.',
      warning: 'WARNING: this wipes the entire disk (CLEAN ALL).'
    },
    bypass: {
      desc: 'For installs on unsupported hardware.',
      tpm: 'Bypass TPM 2.0',
      secureBoot: 'Bypass SecureBoot',
      ramDiskCpu: 'Bypass RAM/Disk/CPU check',
      nro: 'Bypass mandatory online account (BypassNRO)'
    },
    wifi: {
      desc: 'Network joined automatically after setup.',
      enable: 'Configure automatic Wi-Fi connection',
      ssid: 'SSID (network name)',
      password: 'Password',
      hint: 'The password stays visible on purpose so you can catch typos.'
    },
    user: {
      desc: 'The local account Setup creates.',
      username: 'Username',
      password: 'Password',
      autoLogon: 'Automatic sign-in',
      neverExpires: 'Password never expires'
    },
    personalization: {
      desc: 'Applied at first sign-in.',
      darkMode: 'Enable dark mode in Windows',
      fileExt: 'Show file extensions',
      hiddenFiles: 'Show hidden files',
      oemStart: 'Clean OEM icons from the Start menu'
    },
    privacy: {
      desc: 'Turn off data collection and nags.',
      telemetry: 'Disable telemetry',
      edge: 'Disable Edge first-run experience',
      uac: 'Fully disable UAC (User Account Control)'
    },
    performance: {
      desc: 'System level tuning.',
      fastStartup: 'Disable Fast Startup',
      sleep: 'Disable sleep and hibernation',
      mouseAccel: 'Disable mouse acceleration'
    },
    bloatware: {
      desc: 'Selected packages are removed after the first boot.',
      selectAll: 'Select all',
      clear: 'Clear selection',
      count: 'selected'
    },
    scripts: {
      desc: 'Extras executed post-install.',
      winget: 'Install apps with Winget',
      wingetLabel: 'Winget app IDs',
      wingetHint: 'One ID per line.',
      office: 'Install Office 2021',
      officeKey: 'Product key',
      pcManager: 'Install Microsoft PC Manager',
      domain: 'Domain join',
      domainName: 'Domain name',
      domainUser: 'Admin account',
      domainPassword: 'Password'
    },
    action: { reset: 'Reset', generate: 'Generate XML' },
    preview: { copy: 'Copy', download: 'Download', lines: 'lines', target: 'Windows 11 25H2' },
    toast: {
      successTitle: 'Done',
      errorTitle: 'Error',
      generated: 'autounattend.xml preview refreshed.',
      generateError: 'Set a username before generating.',
      copied: 'XML copied to clipboard.',
      copyError: 'Could not copy to the clipboard.',
      downloaded: 'autounattend.xml downloaded.',
      reset: 'All settings restored to defaults.'
    },
    langSwitch: 'Language'
  }
}

function read(source, path) {
  return path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), source)
}

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLang] = useState('hu')

  const t = useCallback(
    (path) => {
      const value = read(dict[lang], path)
      if (value !== undefined) return value
      const fallback = read(dict.hu, path)
      return fallback !== undefined ? fallback : path
    },
    [lang]
  )

  const value = useMemo(
    () => ({ lang, t, setLang, toggleLang: () => setLang((prev) => (prev === 'hu' ? 'en' : 'hu')) }),
    [lang, t]
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}
