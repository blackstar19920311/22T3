import { BLOATWARE } from '../data/bloatware.js'

const esc = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/**
 * Mockup builder: renders a representative answer file from the current UI state.
 * The UI is the product here, this only keeps the preview panel honest.
 */
export function buildXml(config) {
  const out = []
  const line = (indent, text) => out.push('  '.repeat(indent) + text)
  const label = (id) => BLOATWARE.find((app) => app.id === id)?.label ?? id
  const runCommands = []

  line(0, '<?xml version="1.0" encoding="utf-8"?>')
  line(0, '<!-- Windows 11 25H2 answer file -->')
  line(0, '<unattend xmlns="urn:schemas-microsoft-com:unattend">')

  line(1, '<settings pass="windowsPE">')
  line(2, '<component name="Microsoft-Windows-International-Core-WinPE">')
  line(3, `<SetupUILanguage><UILanguage>${esc(config.language)}</UILanguage></SetupUILanguage>`)
  line(3, `<InputLocale>${esc(config.language)}</InputLocale>`)
  line(3, `<UILanguage>${esc(config.language)}</UILanguage>`)
  line(3, `<UserLocale>${esc(config.language)}</UserLocale>`)
  line(2, '</component>')
  line(2, '<component name="Microsoft-Windows-Setup">')

  if (config.partition === 'none') {
    line(3, '<!-- Partitioning: untouched, Setup asks the user -->')
  } else {
    line(3, '<DiskConfiguration>')
    line(4, '<WillShowUI>OnError</WillShowUI>')
    line(4, '<Disk wcm:action="add">')
    line(5, '<DiskID>0</DiskID>')
    line(5, '<WillWipeDisk>true</WillWipeDisk>')
    line(5, '<CreatePartitions>')
    line(6, '<!-- EFI system partition -->')
    line(6, '<CreatePartition wcm:action="add"><Order>1</Order><Type>EFI</Type><Size>600</Size></CreatePartition>')
    line(6, '<CreatePartition wcm:action="add"><Order>2</Order><Type>MSR</Type><Size>16</Size></CreatePartition>')
    if (config.partition === 'autocd') {
      line(6, '<CreatePartition wcm:action="add"><Order>3</Order><Type>Primary</Type><Size>PERCENT_50</Size></CreatePartition>')
      line(6, '<!-- D: data volume -->')
      line(6, '<CreatePartition wcm:action="add"><Order>4</Order><Type>Primary</Type><Extend>true</Extend></CreatePartition>')
    } else {
      line(6, '<CreatePartition wcm:action="add"><Order>3</Order><Type>Primary</Type><Extend>true</Extend></CreatePartition>')
    }
    line(5, '</CreatePartitions>')
    line(4, '</Disk>')
    line(3, '</DiskConfiguration>')
  }

  line(3, '<UserData>')
  line(4, '<AcceptEula>true</AcceptEula>')
  line(4, '<ProductKey><Key /></ProductKey>')
  line(3, '</UserData>')
  line(2, '</component>')
  line(1, '</settings>')

  line(1, '<settings pass="specialize">')
  line(2, '<component name="Microsoft-Windows-Shell-Setup">')
  line(3, `<ComputerName>${esc(config.computerName || 'WIN11-PC')}</ComputerName>`)
  line(3, `<TimeZone>${esc(config.timezone)}</TimeZone>`)
  line(2, '</component>')

  const bypass = []
  if (config.bypass.tpm) bypass.push('BypassTPMCheck')
  if (config.bypass.secureBoot) bypass.push('BypassSecureBootCheck')
  if (config.bypass.ramDiskCpu) bypass.push('BypassRAMCheck', 'BypassStorageCheck', 'BypassCPUCheck')
  if (bypass.length) {
    line(2, '<!-- Hardware requirement bypass -->')
    bypass.forEach((name) =>
      runCommands.push(`reg add "HKLM\\SYSTEM\\Setup\\LabConfig" /v ${name} /t REG_DWORD /d 1 /f`)
    )
  }
  if (config.bypass.nro) {
    runCommands.push('reg add "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\OOBE" /v BypassNRO /t REG_DWORD /d 1 /f')
  }
  if (config.privacy.telemetry) {
    runCommands.push('reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\DataCollection" /v AllowTelemetry /t REG_DWORD /d 0 /f')
  }
  if (config.privacy.edge) {
    runCommands.push('reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Edge" /v HideFirstRunExperience /t REG_DWORD /d 1 /f')
  }
  if (config.privacy.uac) {
    runCommands.push('reg add "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System" /v EnableLUA /t REG_DWORD /d 0 /f')
  }
  if (config.performance.fastStartup) {
    runCommands.push('reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Power" /v HiberbootEnabled /t REG_DWORD /d 0 /f')
  }
  if (config.performance.sleep) runCommands.push('powercfg /hibernate off')
  if (config.performance.mouseAccel) {
    runCommands.push('reg add "HKCU\\Control Panel\\Mouse" /v MouseSpeed /t REG_SZ /d 0 /f')
  }
  if (config.personalization.darkMode) {
    runCommands.push('reg add "HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize" /v AppsUseLightTheme /t REG_DWORD /d 0 /f')
  }
  if (config.personalization.fileExt) {
    runCommands.push('reg add "HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v HideFileExt /t REG_DWORD /d 0 /f')
  }
  if (config.personalization.hiddenFiles) {
    runCommands.push('reg add "HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v Hidden /t REG_DWORD /d 1 /f')
  }
  if (config.personalization.oemStart) runCommands.push('powershell -ExecutionPolicy Bypass -File C:\\Windows\\Setup\\Scripts\\CleanStart.ps1')

  if (runCommands.length) {
    line(2, '<component name="Microsoft-Windows-Deployment">')
    line(3, '<RunSynchronous>')
    runCommands.forEach((cmd, index) => {
      line(4, '<RunSynchronousCommand wcm:action="add">')
      line(5, `<Order>${index + 1}</Order>`)
      line(5, `<Path>${esc(cmd)}</Path>`)
      line(4, '</RunSynchronousCommand>')
    })
    line(3, '</RunSynchronous>')
    line(2, '</component>')
  }
  line(1, '</settings>')

  line(1, '<settings pass="oobeSystem">')
  line(2, '<component name="Microsoft-Windows-Shell-Setup">')
  line(3, '<OOBE>')
  line(4, '<HideEULAPage>true</HideEULAPage>')
  line(4, '<HideOnlineAccountScreens>true</HideOnlineAccountScreens>')
  line(4, '<ProtectYourPC>3</ProtectYourPC>')
  line(3, '</OOBE>')

  if (config.user.name) {
    line(3, '<UserAccounts>')
    line(4, '<LocalAccounts>')
    line(5, '<LocalAccount wcm:action="add">')
    line(6, `<Name>${esc(config.user.name)}</Name>`)
    line(6, '<Group>Administrators</Group>')
    line(6, `<Password><Value>${esc(config.user.password)}</Value><PlainText>true</PlainText></Password>`)
    line(5, '</LocalAccount>')
    line(4, '</LocalAccounts>')
    line(3, '</UserAccounts>')
    if (config.user.neverExpires) line(3, '<!-- Password expiry disabled via net accounts -->')
    if (config.user.autoLogon) {
      line(3, '<AutoLogon>')
      line(4, `<Username>${esc(config.user.name)}</Username>`)
      line(4, '<Enabled>true</Enabled>')
      line(4, '<LogonCount>1</LogonCount>')
      line(3, '</AutoLogon>')
    }
  } else {
    line(3, '<!-- No local account defined yet -->')
  }

  const firstLogon = []
  if (config.wifi.enabled && config.wifi.ssid) {
    firstLogon.push(`netsh wlan add profile filename="C:\\Windows\\Setup\\Scripts\\${config.wifi.ssid}.xml"`)
    firstLogon.push(`netsh wlan connect name="${config.wifi.ssid}"`)
  }
  config.bloatware.forEach((id) =>
    firstLogon.push(`powershell -Command "Get-AppxPackage ${id} | Remove-AppxPackage" :: ${label(id)}`)
  )
  if (config.scripts.winget) {
    config.scripts.wingetApps
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean)
      .forEach((app) => firstLogon.push(`winget install --id ${app} --silent --accept-package-agreements`))
  }
  if (config.scripts.office) {
    firstLogon.push('C:\\Windows\\Setup\\Scripts\\setup-office2021.cmd')
    if (config.scripts.officeKey) firstLogon.push(`cscript ospp.vbs /inpkey:${config.scripts.officeKey}`)
  }
  if (config.scripts.pcManager) firstLogon.push('winget install --id Microsoft.PCManager --silent')
  if (config.scripts.domain && config.scripts.domainName) {
    firstLogon.push(`powershell -Command "Add-Computer -DomainName ${config.scripts.domainName} -Credential ${config.scripts.domainUser} -Restart"`)
  }

  if (firstLogon.length) {
    line(3, '<FirstLogonCommands>')
    firstLogon.forEach((cmd, index) => {
      line(4, '<SynchronousCommand wcm:action="add">')
      line(5, `<Order>${index + 1}</Order>`)
      line(5, `<CommandLine>${esc(cmd)}</CommandLine>`)
      line(4, '</SynchronousCommand>')
    })
    line(3, '</FirstLogonCommands>')
  }

  line(2, '</component>')
  line(1, '</settings>')
  line(0, '</unattend>')

  return out.join('\n')
}
