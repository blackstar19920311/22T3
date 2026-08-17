import { Play, RotateCcw } from 'lucide-react'
import { useI18n } from '../i18n.jsx'
import { useConfig } from '../state/ConfigContext.jsx'
import { useToast } from './Toast.jsx'

export default function ActionBar() {
  const { t } = useI18n()
  const { config, resetConfig } = useConfig()
  const { notify } = useToast()

  const handleReset = () => {
    resetConfig()
    notify('success', t('toast.successTitle'), t('toast.reset'))
  }

  const handleGenerate = () => {
    if (!config.user.name.trim()) {
      notify('error', t('toast.errorTitle'), t('toast.generateError'))
      return
    }
    notify('success', t('toast.successTitle'), t('toast.generated'))
  }

  return (
    <div className="action-bar">
      <button type="button" className="btn btn-secondary" onClick={handleReset}>
        <RotateCcw size={16} />
        {t('action.reset')}
      </button>
      <button type="button" className="btn btn-primary" onClick={handleGenerate}>
        <Play size={16} />
        {t('action.generate')}
      </button>
    </div>
  )
}
