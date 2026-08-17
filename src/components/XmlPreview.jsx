import { useMemo } from 'react'
import { Copy, Download, FileCode2 } from 'lucide-react'
import { useI18n } from '../i18n.jsx'
import { useConfig } from '../state/ConfigContext.jsx'
import { useToast } from './Toast.jsx'
import { buildXml } from '../lib/buildXml.js'
import { XML_FILENAME } from '../constants.js'

export default function XmlPreview() {
  const { t } = useI18n()
  const { config } = useConfig()
  const { notify } = useToast()

  const xml = useMemo(() => buildXml(config), [config])
  const lineCount = useMemo(() => xml.split('\n').length, [xml])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(xml)
      notify('success', t('toast.successTitle'), t('toast.copied'))
    } catch {
      notify('error', t('toast.errorTitle'), t('toast.copyError'))
    }
  }

  const handleDownload = () => {
    try {
      const blob = new Blob([xml], { type: 'application/xml' })
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = XML_FILENAME
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      URL.revokeObjectURL(url)
      notify('success', t('toast.successTitle'), t('toast.downloaded'))
    } catch {
      notify('error', t('toast.errorTitle'), t('toast.copyError'))
    }
  }

  return (
    <aside className="preview-col">
      <div className="editor">
        <div className="editor-head">
          <div className="editor-title">
            <FileCode2 size={14} />
            {XML_FILENAME}
          </div>
          <div className="editor-actions">
            <button type="button" className="btn btn-dark btn-sm" onClick={handleCopy}>
              <Copy size={13} />
              {t('preview.copy')}
            </button>
            <button type="button" className="btn btn-dark btn-sm" onClick={handleDownload}>
              <Download size={13} />
              {t('preview.download')}
            </button>
          </div>
        </div>
        <div className="editor-body">
          <pre>
            <code>{xml}</code>
          </pre>
        </div>
        <div className="editor-foot">
          <span>{t('preview.target')}</span>
          <span>
            {lineCount} {t('preview.lines')}
          </span>
        </div>
      </div>
    </aside>
  )
}
