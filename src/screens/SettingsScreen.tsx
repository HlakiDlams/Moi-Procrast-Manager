import { ChevronRight, Download, Upload } from '../icons'
import { useRef, useState, type ReactNode } from 'react'
import { setSetting, useSettings, type Settings } from '../lib/settings'
import ThemePicker from '../components/ThemePicker'
import { downloadBackup, importData } from '../lib/backup'
import { db } from '../lib/db'
import { addXp } from '../lib/xp'
import Legal from '../components/Legal'
import Feedback from '../components/Feedback'
import TransferPanel from '../transfer/TransferPanel'
import { getAcceptance } from '../lib/eulaAccept'
import { clearRestorePoint } from '../transfer/restorePoint'
import { PROVIDERS, aiRequest, providerOf, type ProviderId } from '../lib/mistral'

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  )
}

export default function SettingsScreen() {
  const s = useSettings()
  const [showKey, setShowKey] = useState(false)
  const [keyStatus, setKeyStatus] = useState<string>('')
  const [msg, setMsg] = useState('')
  const [withKey, setWithKey] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const num =
    <K extends keyof Settings>(k: K, min: number, max: number) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const v = Math.round(Number(e.target.value))
      if (Number.isFinite(v)) setSetting(k, Math.min(max, Math.max(min, v)) as Settings[K])
    }
  const str =
    <K extends keyof Settings>(k: K) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setSetting(k, e.target.value as Settings[K])

  const ai = providerOf(s)

  async function setProvider(id: ProviderId) {
    await setSetting('aiProvider', id)
    // each service has its own model names
    await setSetting('mistralTextModel', PROVIDERS[id].text)
    await setSetting('mistralVisionModel', PROVIDERS[id].vision)
    setKeyStatus('')
  }

  async function testKey() {
    if (!s.mistralApiKey) return setKeyStatus('Add a key first.')
    if (!ai.base) return setKeyStatus('Add the service address first.')
    if (!ai.base.startsWith('https://')) return setKeyStatus('The address must start with https://')
    if (ai.id === 'custom' && !s.mistralTextModel.trim()) return setKeyStatus('Add a text model name first.')
    setKeyStatus('Checking…')
    try {
      const r = await aiRequest(ai.base + '/models', { headers: { Authorization: `Bearer ${s.mistralApiKey}` } })
      setKeyStatus(r.ok ? 'Key works.' : `${ai.name} said ${r.status}. Check the key.`)
    } catch {
      setKeyStatus(`Couldn't reach ${ai.name}. Are you online?`)
    }
  }

  async function onImport(file: File) {
    try {
      await importData(JSON.parse(await file.text()))
      setMsg('Backup restored. For safety, your AI service choice is not restored from a file: check Settings → AI.')
    } catch (e) {
      setMsg(e instanceof Error ? e.message : 'Import failed.')
    }
  }

  const [legal, setLegal] = useState(false)
  const [feedback, setFeedback] = useState(false)

  async function resetAll() {
    if (!confirm('Delete ALL data on this device? Export a backup first if you want to keep it.')) return
    await Promise.all(db.tables.map((t) => t.clear()))
    // theme and display size are remembered outside the database
    for (const k of Object.keys(localStorage)) if (k.startsWith('hp-')) localStorage.removeItem(k)
    // the restore point holds a copy of the old data, so it goes too
    await clearRestorePoint().catch(() => {})
    setMsg('All data deleted from this device.')
  }

  return (
    <div className="stack">
      <section className="sec">
        <h2 className="section-title">About you</h2>
        <div className="card">
          <Field label="Your name">
            <input value={s.name} onChange={str('name')} maxLength={30} />
          </Field>
          <label className="toggle">
            <input type="checkbox" checked={s.showCountdown} onChange={(e) => setSetting('showCountdown', e.target.checked)} />
            <span>Show a countdown on Today</span>
          </label>
          {s.showCountdown && (
            <div className="grid-2">
              <Field label="Counting down to">
                <input value={s.countdownLabel} onChange={str('countdownLabel')} maxLength={40} placeholder="e.g. Final exams, a trip, payday" />
              </Field>
              <Field label="Date">
                <input type="date" value={s.matricStart} onChange={str('matricStart')} />
              </Field>
            </div>
          )}
        </div>
      </section>

      <section className="sec">
        <h2 className="section-title">Display</h2>
        <div className="card">
          <span className="field-label">Colours</span>
          <ThemePicker theme={s.theme} mode={s.mode} onTheme={(id) => setSetting('theme', id)} onMode={(m) => setSetting('mode', m)} />
          <Field label={`Display size: ${s.uiScale}%`} hint="Smaller = more fits on screen. 80% is a good start.">
            <input type="range" min={60} max={130} step={5} value={s.uiScale} onChange={num('uiScale', 60, 130)} className="range" />
          </Field>
          <div className="btn-row">
            {[70, 80, 90, 100].map((v) => (
              <button key={v} className={'btn' + (s.uiScale === v ? ' btn-primary' : '')} onClick={() => setSetting('uiScale', v)}>
                {v}%
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <h2 className="section-title">Focus timer</h2>
        <div className="card">
          <div className="grid-2">
            <Field label="Pomodoro (min)">
              <input type="number" inputMode="numeric" value={s.pomodoroWork} onChange={num('pomodoroWork', 5, 90)} />
            </Field>
            <Field label="Break (min)">
              <input type="number" inputMode="numeric" value={s.pomodoroBreak} onChange={num('pomodoroBreak', 1, 30)} />
            </Field>
            <Field label="Daily XP goal">
              <input type="number" inputMode="numeric" value={s.dailyXpGoal} onChange={num('dailyXpGoal', 10, 500)} />
            </Field>
            <Field label="Water goal (glasses)">
              <input type="number" inputMode="numeric" value={s.waterGoal} onChange={num('waterGoal', 1, 20)} />
            </Field>
            <Field label="Bedtime">
              <input type="time" value={s.bedtime} onChange={str('bedtime')} />
            </Field>
            <Field label="Wake time">
              <input type="time" value={s.wakeTime} onChange={str('wakeTime')} />
            </Field>
          </div>
          <a className="btn btn-ghost full" href="#/alarms">
            Reminders & alarms <ChevronRight size={16} />
          </a>
        </div>
      </section>

      <section className="sec">
        <h2 className="section-title" id="ai">
          AI (unlocks Advanced)
        </h2>
        <div className="card">
          <p className="muted small">
            Optional. Unlocks Advanced in Study: AI lessons on any topic, extra explanations and the Homework Checker. Your key is saved only on this device and is only ever sent to the service you
            pick.
          </p>
          <Field label="AI service">
            <select value={ai.id} onChange={(e) => setProvider(e.target.value as ProviderId)}>
              <option value="mistral">Mistral (free tier available)</option>
              <option value="openai">OpenAI</option>
              <option value="custom">Other (OpenAI-compatible)</option>
            </select>
          </Field>
          {ai.id === 'custom' && (
            <Field label="Service address" hint="The base URL from your provider's docs. It must work like OpenAI's chat completions API.">
              <input value={s.aiBaseUrl} onChange={str('aiBaseUrl')} placeholder="https://api.example.com/v1" spellCheck={false} autoCapitalize="off" inputMode="url" />
            </Field>
          )}
          <Field label="API key">
            <div className="input-row">
              <input type={showKey ? 'text' : 'password'} value={s.mistralApiKey} onChange={str('mistralApiKey')} placeholder={ai.preset.keyHint} autoComplete="off" spellCheck={false} />
              <button className="btn btn-ghost" onClick={() => setShowKey((v) => !v)} type="button">
                {showKey ? 'Hide' : 'Show'}
              </button>
            </div>
          </Field>
          <div className="grid-2">
            <Field label="Text model">
              <input value={s.mistralTextModel} onChange={str('mistralTextModel')} spellCheck={false} />
            </Field>
            <Field label="Photo model">
              <input value={s.mistralVisionModel} onChange={str('mistralVisionModel')} spellCheck={false} />
            </Field>
          </div>
          <div className="row-between">
            <button className="btn" onClick={testKey} type="button">
              Test key
            </button>
            <span className="small">{keyStatus}</span>
          </div>
        </div>
      </section>

      <TransferPanel />

      <section className="sec">
        <h2 className="section-title">Backup</h2>
        <div className="card">
          <p className="muted small">Everything lives on this phone. Export a JSON backup now and then.</p>
          <label className="toggle">
            <input type="checkbox" checked={withKey} onChange={(e) => setWithKey(e.target.checked)} />
            <span>Include my API key in the backup</span>
          </label>
          <div className="btn-row">
            <button className="btn btn-primary" onClick={() => downloadBackup(withKey)}>
              <Download size={16} /> Export
            </button>
            <button className="btn" onClick={() => fileRef.current?.click()}>
              <Upload size={16} /> Import
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0]
                if (f) onImport(f)
                e.target.value = ''
              }}
            />
          </div>
          {msg && <p className="small">{msg}</p>}
        </div>
      </section>

      <section className="sec">
        <h2 className="section-title">Danger zone</h2>
        <div className="card">
          <p className="muted small">Redo setup: choose your subjects, courses and fixed week again. Your logs, XP and marks stay.</p>
          <div className="btn-row">
            <button className="btn" onClick={() => setSetting('onboarded', false)}>
              Redo setup
            </button>
            {import.meta.env.DEV && (
              <button className="btn btn-ghost" onClick={() => addXp(10, 'today', 'dev test')}>
                +10 test XP
              </button>
            )}
            <button className="btn btn-danger" onClick={resetAll}>
              Delete all data
            </button>
          </div>
        </div>
      </section>
      <section className="sec">
        <h2 className="section-title">About</h2>
        <div className="card">
          <p>
            Made by <strong>HFactor543 Studios</strong>
          </p>
          <p className="muted small">Your data stays on this device. No accounts, ads or tracking.</p>
          {getAcceptance() && (
            <p className="muted small">You agreed to the EULA and privacy policy on {new Date(getAcceptance()!.at).toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' })}.</p>
          )}
          <div className="btn-row">
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setFeedback(true)}>
              Send feedback
            </button>
            <button className="btn" style={{ flex: 1 }} onClick={() => setLegal(true)}>
              Privacy and EULA
            </button>
          </div>
        </div>
      </section>
      {legal && <Legal onClose={() => setLegal(false)} />}
      {feedback && <Feedback onClose={() => setFeedback(false)} />}
      <p className="muted small center">
        Un-procrast-inator {__VERSION__} · build {__BUILD__} · {__BUILT_AT__}
      </p>
    </div>
  )
}
