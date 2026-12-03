import { App as CapApp } from '@capacitor/app'
import { useCallback, useEffect, useRef, useState } from 'react'
import { EULA_EFFECTIVE } from './eula'
import { LEGAL_CHANGES } from './legalVersion'
import PrivacyText from './PrivacyText'
import EulaText from './EulaText'
import { getAcceptance, recordAgreement } from '../lib/eulaAccept'
import { isIOS, isNative } from '../lib/platform'

/**
 * Shown on first use, and again whenever the agreement changes. Nothing else in the app can be reached
 * until it is read to the end and agreed to.
 */
export default function EulaGate({ onAgree }: { onAgree: () => void }) {
  // someone who agreed to an older version sees a "changed" notice
  const [changed] = useState(() => getAcceptance() !== null)
  const box = useRef<HTMLDivElement>(null)
  const [atEnd, setAtEnd] = useState(false)
  const [checked, setChecked] = useState(false)
  const [declined, setDeclined] = useState(false)

  const measure = useCallback(() => {
    const el = box.current
    if (el && el.scrollTop + el.clientHeight >= el.scrollHeight - 12) setAtEnd(true)
  }, [])
  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure, declined])

  function closeApp() {
    if (isNative) CapApp.exitApp().catch(() => {})
    else window.close()
  }

  if (declined) {
    return (
      <div className="eula-gate" role="dialog" aria-modal="true" aria-labelledby="eula-title">
        <div className="eula-card">
          <h1 id="eula-title">You need to agree to use the app</h1>
          <p>Un-procrast-inator cannot be used unless you agree to the agreement. Nothing was saved and nothing was sent anywhere.</p>
          <div className="btn-row">
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setDeclined(false)}>
              Go back and read it
            </button>
            {!isIOS && (
              <button className="btn" onClick={closeApp}>
                Close the app
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="eula-gate" role="dialog" aria-modal="true" aria-labelledby="eula-title">
      <div className="eula-card">
        <h1 id="eula-title">{changed ? 'Our terms have changed' : 'Before you start'}</h1>
        <p className="muted small">
          {changed ? `New version effective ${EULA_EFFECTIVE}. ${LEGAL_CHANGES}` : 'Please read the agreement and the privacy policy. Scroll to the end, then agree to continue.'}
        </p>
        <div className="eula-scroll" ref={box} onScroll={measure} tabIndex={0} aria-label="End User License Agreement and Privacy Policy">
          <EulaText />
          <PrivacyText />
        </div>
        {!atEnd && <p className="field-hint">Scroll to the end to continue.</p>}
        <label className="toggle">
          <input type="checkbox" checked={checked} disabled={!atEnd} onChange={(e) => setChecked(e.target.checked)} />
          <span>I have read and agree to the agreement and privacy policy. If I am under 18, my parent or guardian agrees too.</span>
        </label>
        <div className="btn-row">
          <button
            className="btn btn-primary"
            style={{ flex: 1 }}
            disabled={!atEnd || !checked}
            onClick={() => {
              recordAgreement()
              onAgree()
            }}
          >
            I agree and continue
          </button>
          <button className="btn" onClick={() => setDeclined(true)}>
            I do not agree
          </button>
        </div>
      </div>
    </div>
  )
}
