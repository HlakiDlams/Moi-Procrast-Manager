import { X } from '../icons'
import { useState } from 'react'

import { EULA, EULA_EFFECTIVE } from './eula'

export const LEGAL_UPDATED = EULA_EFFECTIVE
const REPO = 'github.com/HlakiDlams/Moi-Procrast-Manager'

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

        {tab === 'privacy' && (
          <div className="legal-body">
            <p className="muted small">Last updated {LEGAL_UPDATED}</p>
            <h3>The short version</h3>
            <p>Everything you enter stays on this device. There are no accounts, no ads, no analytics, no tracking and no cookies. Nobody else, including the developer, can see your data.</p>

            <h3>What the app stores, and where</h3>
            <p>
              The app saves what you type or log: your name and profile (which can include date of birth, gender, race, height and weight), schedule, study progress, homework checks, mood, sleep,
              water, meals, steps, workouts, goals, reminders and, if you turn it on, period and symptom logs. Some of this is health information. It is kept in this app's private storage on your
              device and is used only to show it back to you and to plan your week. Every profile field is optional.
            </p>

            <h3>When data leaves your device</h3>
            <p>Only in these cases, and only when you start them:</p>
            <ul>
              <li>
                <b>Advanced (AI lessons, Homework Checker, Explain more).</b> If you add your own AI key, the topic you type, the photos you choose, the subject, your grade and the question text are
                sent to the AI service you picked to be written, marked or explained. By default that is Mistral AI (api.mistral.ai, a company in France); you can choose OpenAI or another service in
                Settings. Your profile and health logs are never sent. The service handles that data under its own privacy policy and your own account with it. Avoid photographing names, ID numbers or
                other people's work.
              </li>
              <li>
                <b>Alarms.</b> On Android, an alarm you set is handed to your phone's Clock app, with its label and time.
              </li>
              <li>
                <b>Backups.</b> Export creates a file containing all your data. It goes wherever you save or send it, so keep it somewhere safe.
              </li>
              <li>
                <b>Feedback.</b> The Send feedback screen shows exactly what it would send: your message and, if you leave it ticked, the app version, screen, theme, window size and device type. It is
                only sent when you tap Email or Open on GitHub, to the developer. It never includes your name, profile, health logs, schedule or marks. A GitHub issue is public.
              </li>
              <li>
                <b>Moving your data to another device.</b> If you tap Send my data, a copy of your data is locked on your device with a one-time code and held for up to 10 minutes on a transfer
                service run by HFactor543 Studios on Cloudflare. The code never leaves your devices, so neither we nor Cloudflare can read the copy. It is deleted when your other device collects it,
                or after 10 minutes. Like any internet service, it sees normal connection details such as your IP address and the time. Your AI key is only included if you tick the box.
              </li>
            </ul>

            <h3>Permissions</h3>
            <p>
              Notifications are used for reminders. The camera and photo library are used only when you add homework pages. The motion or step sensor is used only if you turn on automatic step
              counting, and the count stays on your device. The app does not use your location, contacts or microphone.
            </p>

            <h3>Seeing, correcting and deleting your data</h3>
            <p>
              You can see and change everything in the app itself. To take a copy, use Settings, Backup, Export. To delete everything, use Settings, Delete all data, or uninstall the app. Because
              nothing is stored anywhere else, that removes it completely. To have an AI service delete what you sent it, use your account with that service.
            </p>

            <h3>If you are under 18</h3>
            <p>
              Ask a parent or guardian before you use the app, and especially before you add an AI key or send homework photos. Under South African law (POPIA) a parent or guardian must agree to a
              child's personal information being processed.
            </p>

            <h3>Changes and contact</h3>
            <p>
              If the app ever starts handling data differently, this page will change first and the date above will be updated. Questions or requests: contact HFactor543 Studios, the developer,
              through the person who shared the app with you or by opening an issue at {REPO}.
            </p>
          </div>
        )}

        {tab === 'eula' && (
          <div className="legal-body">
            <h3 style={{ marginTop: 0 }}>Un-procrast-inator: End User License Agreement</h3>
            <p className="muted small">HFactor543 Studios · Effective {EULA_EFFECTIVE}</p>
            <p>Please read this agreement before using the Software. By installing or using it, you agree to these terms.</p>
            {EULA.map((sec) => (
              <section key={sec.title}>
                <h3>{sec.title}</h3>
                {sec.body.map((b, i) =>
                  typeof b === 'string' ? (
                    <p key={i}>{b}</p>
                  ) : (
                    <ul key={i}>
                      {b.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  ),
                )}
              </section>
            ))}
          </div>
        )}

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
