import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Sidebar from './components/Sidebar.jsx'
import ActionBar from './components/ActionBar.jsx'
import XmlPreview from './components/XmlPreview.jsx'
import {
  BloatwareSection,
  BypassSection,
  ManualSection,
  PartitionSection,
  PerformanceSection,
  PersonalizationSection,
  PresetsSection,
  PrivacySection,
  ScriptsSection,
  SystemSection,
  UserSection,
  WifiSection
} from './sections/Sections.jsx'

export default function App() {
  const [active, setActive] = useState('presets')

  const goToSection = useCallback((id) => {
    const target = document.getElementById(id)
    if (!target) return
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActive(id)
  }, [])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-section]'))
    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length) setActive(visible[0].target.dataset.section)
      },
      { rootMargin: '-110px 0px -55% 0px', threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Header />
      <div className="layout">
        <Sidebar active={active} onNavigate={goToSection} />

        <main className="form-col">
          <ManualSection />
          <PresetsSection />
          <SystemSection />
          <PartitionSection />
          <BypassSection />
          <WifiSection />
          <UserSection />
          <PersonalizationSection />
          <PrivacySection />
          <PerformanceSection />
          <BloatwareSection />
          <ScriptsSection />
          <ActionBar />
        </main>

        <XmlPreview />
      </div>
    </>
  )
}
