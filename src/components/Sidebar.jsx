import { useI18n } from '../i18n.jsx'
import { NAV_ITEMS } from './navItems.js'

export default function Sidebar({ active, onNavigate }) {
  const { t } = useI18n()

  return (
    <nav className="sidebar" aria-label={t('nav.label')}>
      <div className="sidebar-label">{t('nav.label')}</div>
      <ul className="nav-list">
        {NAV_ITEMS.map(({ id, icon: Icon }) => (
          <li key={id}>
            <button
              type="button"
              className={active === id ? 'nav-link active' : 'nav-link'}
              onClick={() => onNavigate(id)}
              aria-current={active === id ? 'true' : undefined}
            >
              <Icon size={16} />
              {t(`nav.${id}`)}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
