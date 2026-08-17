import { Languages, Tag, Wrench } from 'lucide-react'
import { useI18n } from '../i18n.jsx'
import { APP_VERSION } from '../constants.js'

export default function Header() {
  const { t, lang, toggleLang } = useI18n()

  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="brand">
          <span className="brand-mark">
            <Wrench size={18} />
          </span>
          <div>
            <h1>{t('header.title')}</h1>
            <div className="subtitle">{t('header.subtitle')}</div>
          </div>
        </div>
        <div className="header-tools">
          <span className="version-badge">
            <Tag size={12} />
            {APP_VERSION}
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={toggleLang}
            title={t('langSwitch')}
            aria-label={t('langSwitch')}
          >
            <Languages size={14} />
            {lang === 'hu' ? 'HU / EN' : 'EN / HU'}
          </button>
        </div>
      </div>
    </header>
  )
}
