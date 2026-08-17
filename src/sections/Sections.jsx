import { AlertTriangle, Box, BookOpen, Check as CheckIcon, Rocket, Sparkles } from 'lucide-react'
import { Card, Check, PasswordField, SelectField, TextField } from '../components/ui.jsx'
import { iconFor } from '../components/navItems.js'
import { useI18n } from '../i18n.jsx'
import { useConfig } from '../state/ConfigContext.jsx'
import { LANGUAGES, PARTITION_LAYOUTS, TIMEZONES } from '../data/options.js'
import { BLOATWARE } from '../data/bloatware.js'

const PRESETS = [
  { id: 'vanilla', icon: Box },
  { id: 'recommended', icon: Sparkles },
  { id: 'maximal', icon: Rocket }
]

const SEGMENT_ORDER = ['system', 'windows', 'data', 'recovery']

export function ManualSection() {
  const { t } = useI18n()
  const steps = t('manual.steps')

  return (
    <Card icon={BookOpen} title={t('manual.title')} tone="info">
      <ol>
        {(Array.isArray(steps) ? steps : []).map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p>{t('manual.note')}</p>
    </Card>
  )
}

export function PresetsSection() {
  const { t } = useI18n()
  const { config, applyPreset } = useConfig()

  return (
    <Card id="presets" icon={iconFor('presets')} title={t('nav.presets')} desc={t('presets.desc')}>
      <div className="preset-grid">
        {PRESETS.map(({ id, icon: Icon }) => {
          const active = config.preset === id
          return (
            <button
              key={id}
              type="button"
              className={active ? 'preset active' : 'preset'}
              onClick={() => applyPreset(id)}
              aria-pressed={active}
            >
              <span className="preset-top">
                <Icon size={18} />
                {active ? <CheckIcon size={16} /> : null}
              </span>
              <span className="preset-name">{t(`presets.${id}.name`)}</span>
              <span className="preset-desc">{t(`presets.${id}.desc`)}</span>
            </button>
          )
        })}
      </div>
    </Card>
  )
}

export function SystemSection() {
  const { t } = useI18n()
  const { config, setField } = useConfig()

  return (
    <Card id="system" icon={iconFor('system')} title={t('nav.system')} desc={t('system.desc')}>
      <TextField
        label={t('system.computerName')}
        value={config.computerName}
        onChange={(value) => setField('computerName', value)}
        placeholder="WIN11-PC"
        hint={t('system.computerNameHint')}
      />
      <div className="grid-2">
        <SelectField
          label={t('system.language')}
          value={config.language}
          options={LANGUAGES}
          onChange={(value) => setField('language', value)}
        />
        <SelectField
          label={t('system.timezone')}
          value={config.timezone}
          options={TIMEZONES}
          onChange={(value) => setField('timezone', value)}
        />
      </div>
    </Card>
  )
}

export function PartitionSection() {
  const { t } = useI18n()
  const { config, setField } = useConfig()
  const layout = PARTITION_LAYOUTS[config.partition] ?? []
  const wipes = config.partition !== 'none'

  const options = [
    { value: 'none', label: t('partition.none') },
    { value: 'auto', label: t('partition.auto') },
    { value: 'autocd', label: t('partition.autocd') }
  ]

  return (
    <Card id="partition" icon={iconFor('partition')} title={t('nav.partition')} desc={t('partition.desc')}>
      <SelectField
        label={t('partition.mode')}
        value={config.partition}
        options={options}
        onChange={(value) => setField('partition', value)}
      />

      {wipes ? (
        <>
          <div className="disk" role="img" aria-label={t('partition.mode')}>
            {SEGMENT_ORDER.map((key) => {
              const segment = layout.find((item) => item.key === key)
              const width = segment ? segment.width : 0
              const name = t(`partition.seg.${key}`)
              return (
                <div
                  key={key}
                  className={`disk-seg seg-${key}`}
                  style={{ width: `${width}%` }}
                  title={segment ? `${name} · ${segment.size}` : undefined}
                >
                  {width >= 12 ? name : null}
                </div>
              )
            })}
          </div>
          <div className="disk-legend">
            {layout.map((segment) => {
              const name = t(`partition.seg.${segment.key}`)
              return (
                <span key={segment.key}>
                  <i className={`dot seg-${segment.key}`} />
                  {name} · {segment.size}
                </span>
              )
            })}
          </div>
          <p className="warn">
            <AlertTriangle size={15} />
            {t('partition.warning')}
          </p>
        </>
      ) : (
        <p className="empty-note">{t('partition.idle')}</p>
      )}
    </Card>
  )
}

export function BypassSection() {
  const { t } = useI18n()
  const { config, toggleGroupField } = useConfig()
  const keys = ['tpm', 'secureBoot', 'ramDiskCpu', 'nro']

  return (
    <Card id="bypass" icon={iconFor('bypass')} title={t('nav.bypass')} desc={t('bypass.desc')}>
      <div className="check-list">
        {keys.map((key) => (
          <Check
            key={key}
            checked={config.bypass[key]}
            onChange={() => toggleGroupField('bypass', key)}
            label={t(`bypass.${key}`)}
          />
        ))}
      </div>
    </Card>
  )
}

export function WifiSection() {
  const { t } = useI18n()
  const { config, setGroupField, toggleGroupField } = useConfig()

  return (
    <Card id="wifi" icon={iconFor('wifi')} title={t('nav.wifi')} desc={t('wifi.desc')}>
      <Check
        checked={config.wifi.enabled}
        onChange={() => toggleGroupField('wifi', 'enabled')}
        label={t('wifi.enable')}
      />
      {config.wifi.enabled ? (
        <div className="sub-panel">
          <TextField
            label={t('wifi.ssid')}
            value={config.wifi.ssid}
            onChange={(value) => setGroupField('wifi', 'ssid', value)}
            placeholder="HomeNet_5G"
          />
          <PasswordField
            label={t('wifi.password')}
            value={config.wifi.password}
            onChange={(value) => setGroupField('wifi', 'password', value)}
            hint={t('wifi.hint')}
          />
        </div>
      ) : null}
    </Card>
  )
}

export function UserSection() {
  const { t } = useI18n()
  const { config, setGroupField, toggleGroupField } = useConfig()

  return (
    <Card id="user" icon={iconFor('user')} title={t('nav.user')} desc={t('user.desc')}>
      <div className="grid-2">
        <TextField
          label={t('user.username')}
          value={config.user.name}
          onChange={(value) => setGroupField('user', 'name', value)}
          placeholder="Admin"
        />
        <PasswordField
          label={t('user.password')}
          value={config.user.password}
          onChange={(value) => setGroupField('user', 'password', value)}
        />
      </div>
      <div className="check-list">
        <Check
          checked={config.user.autoLogon}
          onChange={() => toggleGroupField('user', 'autoLogon')}
          label={t('user.autoLogon')}
        />
        <Check
          checked={config.user.neverExpires}
          onChange={() => toggleGroupField('user', 'neverExpires')}
          label={t('user.neverExpires')}
        />
      </div>
    </Card>
  )
}

function CheckGroup({ id, group, keys }) {
  const { t } = useI18n()
  const { config, toggleGroupField } = useConfig()

  return (
    <Card id={id} icon={iconFor(id)} title={t(`nav.${id}`)} desc={t(`${group}.desc`)}>
      <div className="check-list">
        {keys.map((key) => (
          <Check
            key={key}
            checked={config[group][key]}
            onChange={() => toggleGroupField(group, key)}
            label={t(`${group}.${key}`)}
          />
        ))}
      </div>
    </Card>
  )
}

export function PersonalizationSection() {
  return (
    <CheckGroup
      id="personalization"
      group="personalization"
      keys={['darkMode', 'fileExt', 'hiddenFiles', 'oemStart']}
    />
  )
}

export function PrivacySection() {
  return <CheckGroup id="privacy" group="privacy" keys={['telemetry', 'edge', 'uac']} />
}

export function PerformanceSection() {
  return <CheckGroup id="performance" group="performance" keys={['fastStartup', 'sleep', 'mouseAccel']} />
}

export function BloatwareSection() {
  const { t } = useI18n()
  const { config, toggleBloatware, setAllBloatware } = useConfig()

  return (
    <Card id="bloatware" icon={iconFor('bloatware')} title={t('nav.bloatware')} desc={t('bloatware.desc')}>
      <div className="bulk-row">
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setAllBloatware(true)}>
          {t('bloatware.selectAll')}
        </button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setAllBloatware(false)}>
          {t('bloatware.clear')}
        </button>
        <span className="bulk-count">
          {config.bloatware.length} / {BLOATWARE.length} {t('bloatware.count')}
        </span>
      </div>
      <div className="grid-3">
        {BLOATWARE.map((app) => (
          <Check
            key={app.id}
            checked={config.bloatware.includes(app.id)}
            onChange={() => toggleBloatware(app.id)}
            label={app.label}
          />
        ))}
      </div>
    </Card>
  )
}

export function ScriptsSection() {
  const { t } = useI18n()
  const { config, setGroupField, toggleGroupField } = useConfig()
  const s = config.scripts

  return (
    <Card id="scripts" icon={iconFor('scripts')} title={t('nav.scripts')} desc={t('scripts.desc')}>
      <Check
        checked={s.winget}
        onChange={() => toggleGroupField('scripts', 'winget')}
        label={t('scripts.winget')}
      />
      {s.winget ? (
        <div className="sub-panel">
          <div className="field">
            <label htmlFor="winget-apps">{t('scripts.wingetLabel')}</label>
            <textarea
              id="winget-apps"
              value={s.wingetApps}
              spellCheck={false}
              placeholder={'Mozilla.Firefox\n7zip.7zip\nVideoLAN.VLC\nNotepad++.Notepad++'}
              onChange={(event) => setGroupField('scripts', 'wingetApps', event.target.value)}
            />
            <span className="field-hint">{t('scripts.wingetHint')}</span>
          </div>
        </div>
      ) : null}

      <Check
        checked={s.office}
        onChange={() => toggleGroupField('scripts', 'office')}
        label={t('scripts.office')}
      />
      {s.office ? (
        <div className="sub-panel">
          <TextField
            label={t('scripts.officeKey')}
            value={s.officeKey}
            onChange={(value) => setGroupField('scripts', 'officeKey', value)}
            placeholder="XXXXX-XXXXX-XXXXX-XXXXX-XXXXX"
          />
        </div>
      ) : null}

      <Check
        checked={s.pcManager}
        onChange={() => toggleGroupField('scripts', 'pcManager')}
        label={t('scripts.pcManager')}
      />

      <Check
        checked={s.domain}
        onChange={() => toggleGroupField('scripts', 'domain')}
        label={t('scripts.domain')}
      />
      {s.domain ? (
        <div className="sub-panel">
          <TextField
            label={t('scripts.domainName')}
            value={s.domainName}
            onChange={(value) => setGroupField('scripts', 'domainName', value)}
            placeholder="corp.local"
          />
          <div className="grid-2">
            <TextField
              label={t('scripts.domainUser')}
              value={s.domainUser}
              onChange={(value) => setGroupField('scripts', 'domainUser', value)}
              placeholder="CORP\\joiner"
            />
            <PasswordField
              label={t('scripts.domainPassword')}
              value={s.domainPassword}
              onChange={(value) => setGroupField('scripts', 'domainPassword', value)}
            />
          </div>
        </div>
      ) : null}
    </Card>
  )
}
