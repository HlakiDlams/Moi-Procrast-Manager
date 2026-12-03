import { X } from '../icons'
import { useState } from 'react'

import EulaText from './EulaText'
import PrivacyText from './PrivacyText'

type Tab = 'privacy' | 'eula' | 'licences'

const LICENCES: [string, string][] = [
  ['React, React DOM', 'MIT'],
  ['Capacitor (core, Android, iOS, App, Local Notifications)', 'MIT'],
  ['Dexie, dexie-react-hooks', 'Apache 2.0'],
  ['Bricolage Grotesque (font)', 'SIL Open Font License 1.1'],
  ['Figtree (font)', 'SIL Open Font License 1.1'],
  ['Workbox (offline support)', 'MIT'],
]

/** Privacy policy, terms of use and open-source licences, in plain language. */
export default function Legal({ start = 'privacy', onClose }: { start?: Tab; onClose: () => void }) {
  const [tab, setTab] = useState<Tab>(start)
  return (
    <div className="sheet-backdrop modal legal-backdrop" onClick={onClose}>
      <div className="sheet modal-sheet legal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Privacy, EULA and licences">
        <div className="row-between">
          <h2>Privacy and EULA</h2>
          <button type="button" className="icon-btn subtle" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="seg seg-3" role="tablist">
          {(['privacy', 'eula', 'licences'] as const).map((t) => (
            <button type="button" key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>
              {t === 'privacy' ? 'Privacy' : t === 'eula' ? 'EULA' : 'Open source'}
            </button>
          ))}
        </div>

        {tab === 'privacy' && <PrivacyText />}

        {tab === 'eula' && <EulaText />}

        {tab === 'licences' && (
          <div className="legal-body">
            <p>The app is built with open-source software and fonts. Thank you to their authors.</p>
            <ul className="history small">
              {LICENCES.map(([name, lic]) => (
                <li key={name}>
                  <span>{name}</span>
                  <span className="muted">{lic}</span>
                </li>
              ))}
            </ul>
            <p className="muted small">
              Lesson text, exercise descriptions, the app icon and the icon set were made for this app. It uses no stock photos and no third-party trackers or advertising code.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
