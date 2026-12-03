import { useCallback, useEffect, useRef, useState } from 'react'
import { X } from '../icons'
import { useSettings } from '../lib/settings'
import { CODE_LENGTH, WrongCodeError, derive, formatCode, makeCode, normalizeCode, open as openBlob, seal } from './crypto'
import { applyTransfer, buildTransfer, inspect, type TransferSummary } from './data'
import { RelayError, download, remove, upload, waiting } from './relay'

const LIFETIME_MS = 10 * 60_000

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))
const msg = (e: unknown) => (e instanceof Error ? e.message : 'Something went wrong. Try again.')

function Shell({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="sheet-backdrop modal legal-backdrop" onClick={onClose}>
      <div className="sheet modal-sheet legal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={title}>
        <div className="row-between">
          <h2>{title}</h2>
          <button type="button" className="icon-btn subtle" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

/** Show a code on this device; the other device types it in. */
function Send({ onClose }: { onClose: () => void }) {
  const s = useSettings()
  const hasKey = !!s.mistralApiKey.trim()
  const [includeKey, setIncludeKey] = useState(false)
  const [phase, setPhase] = useState<'ready' | 'working' | 'shown' | 'collected' | 'expired'>('ready')
  const [code, setCode] = useState('')
  const [left, setLeft] = useState(LIFETIME_MS)
  const [err, setErr] = useState('')
  const [copied, setCopied] = useState(false)
  const idRef = useRef('')
  const startedRef = useRef(0)

  async function create() {
    setPhase('working')
    setErr('')
    try {
      const text = await buildTransfer(includeKey)
      for (let attempt = 0; attempt < 3; attempt++) {
        const c = makeCode()
        const { id, blob } = await seal(c, text)
        if (await upload(id, blob)) {
          idRef.current = id
          startedRef.current = Date.now()
          setCode(c)
          setLeft(LIFETIME_MS)
          setPhase('shown')
          return
        }
      }
      throw new Error('Could not make a unique code. Try again.')
    } catch (e) {
      setErr(msg(e))
      setPhase('ready')
    }
  }

  // count down, and notice when the other device has collected it
  useEffect(() => {
    if (phase !== 'shown') return
    const tick = setInterval(() => {
      const remaining = LIFETIME_MS - (Date.now() - startedRef.current)
      setLeft(Math.max(0, remaining))
      if (remaining <= 0) setPhase('expired')
    }, 1000)
    const poll = setInterval(async () => {
      try {
        if (!(await waiting(idRef.current)) && Date.now() - startedRef.current < LIFETIME_MS - 5000) setPhase('collected')
      } catch {
        // offline for a moment: keep waiting
      }
    }, 4000)
    return () => {
      clearInterval(tick)
      clearInterval(poll)
    }
  }, [phase])

  async function cancel() {
    if (idRef.current) await remove(idRef.current)
    onClose()
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const mm = String(Math.floor(left / 60_000))
  const ss = String(Math.floor((left % 60_000) / 1000)).padStart(2, '0')

  return (
    <Shell title="Send my data" onClose={phase === 'shown' ? cancel : onClose}>
      {(phase === 'ready' || phase === 'working') && (
        <>
          <p className="muted small">
            Copies your data to your other device with a one-time code. It is locked with that code before it leaves this device, and the transfer service cannot read it. It is deleted after 10
            minutes or as soon as it is collected.
          </p>
          {hasKey && (
            <label className="toggle">
              <input type="checkbox" checked={includeKey} onChange={(e) => setIncludeKey(e.target.checked)} />
              <span>Include my AI key</span>
            </label>
          )}
          <p className="field-hint">Your display size, theme, AI service choice and Clock-app alarms stay as they are on each device.</p>
          {err && <p className="small warn-text">{err}</p>}
          <button className="btn btn-primary btn-xl" onClick={create} disabled={phase === 'working'}>
            {phase === 'working' ? 'Preparing…' : 'Create code'}
          </button>
        </>
      )}
      {phase === 'shown' && (
        <>
          <p className="muted small">On your other device open Settings, Move to another device, Receive, and type this code:</p>
          <div className="transfer-code" aria-label="Your code">
            {formatCode(code)}
          </div>
          <div className="row-between small">
            <span className="muted">
              Valid for {mm}:{ss}
            </span>
            <button className="link-btn small" onClick={copy}>
              {copied ? 'Copied' : 'Copy code'}
            </button>
          </div>
          <p className="field-hint">Keep this screen open until the other device says it has your data.</p>
          <button className="btn full" onClick={cancel}>
            Cancel and delete
          </button>
        </>
      )}
      {phase === 'collected' && (
        <>
          <p>Your other device has collected your data, and the copy has been deleted.</p>
          <button className="btn btn-primary btn-xl" onClick={onClose}>
            Done
          </button>
        </>
      )}
      {phase === 'expired' && (
        <>
          <p>This code has expired and the copy was deleted. Make a new one when your other device is ready.</p>
          <button className="btn btn-primary btn-xl" onClick={onClose}>
            Close
          </button>
        </>
      )}
    </Shell>
  )
}

/** Type the code shown on the other device. */
export function Receive({ onClose, welcome = false }: { onClose: () => void; welcome?: boolean }) {
  const [text, setText] = useState('')
  const [phase, setPhase] = useState<'type' | 'looking' | 'confirm' | 'applying' | 'done'>('type')
  const [err, setErr] = useState('')
  const [found, setFound] = useState<{ summary: TransferSummary; data: ReturnType<typeof inspect>['data']; id: string } | null>(null)

  const find = useCallback(async () => {
    const code = normalizeCode(text)
    if (!code) {
      setErr(`A code has ${CODE_LENGTH} letters and numbers, like K7M2Q-9XW4B.`)
      return
    }
    setErr('')
    setPhase('looking')
    try {
      const { id } = await derive(code)
      let blob: string | null = null
      // a brand-new code can take a few seconds to be visible everywhere
      for (let i = 0; i < 4 && blob === null; i++) {
        blob = await download(id)
        if (blob === null && i < 3) await delay(2500)
      }
      if (blob === null) throw new Error('No transfer found for that code. Check it, and remember codes last 10 minutes.')
      const plain = await openBlob(code, blob)
      const { data, summary } = inspect(plain)
      setFound({ data, summary, id })
      setPhase('confirm')
    } catch (e) {
      setErr(e instanceof WrongCodeError ? 'That code did not unlock the data. Check it and try again.' : e instanceof RelayError ? e.message : msg(e))
      setPhase('type')
    }
  }, [text])

  async function apply() {
    if (!found) return
    setPhase('applying')
    try {
      await applyTransfer(found.data)
      await remove(found.id)
      // on first run the welcome screen (which hosts this dialog) closes as soon as the data lands, so just reload
      if (welcome) location.reload()
      else setPhase('done')
    } catch (e) {
      setErr(msg(e))
      setPhase('confirm')
    }
  }

  const when = found?.summary.at ? new Date(found.summary.at).toLocaleString('en-ZA', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : ''

  return (
    <Shell title="Receive data" onClose={phase === 'done' ? () => location.reload() : onClose}>
      {(phase === 'type' || phase === 'looking') && (
        <>
          <p className="muted small">On your other device open Settings, Move to another device, Send my data, then type the code it shows.</p>
          <label className="field">
            <span className="field-label">Code</span>
            <input
              className="transfer-input"
              value={text}
              onChange={(e) => setText(e.target.value.toUpperCase().slice(0, CODE_LENGTH + 4))}
              placeholder="XXXXX-XXXXX"
              autoCapitalize="characters"
              autoComplete="off"
              spellCheck={false}
              autoFocus
              disabled={phase === 'looking'}
              onKeyDown={(e) => e.key === 'Enter' && find()}
            />
          </label>
          {err && <p className="small warn-text">{err}</p>}
          <button className="btn btn-primary btn-xl" onClick={find} disabled={phase === 'looking' || !text.trim()}>
            {phase === 'looking' ? 'Looking…' : 'Find my data'}
          </button>
        </>
      )}
      {(phase === 'confirm' || phase === 'applying') && found && (
        <>
          <p>
            Found data from <strong>{found.summary.device}</strong>
            {when ? `, sent ${when}` : ''}. It has {found.summary.lessons} lessons done and {found.summary.entries} saved entries.
          </p>
          <p className="small warn-text">
            {welcome ? 'This sets up this device with that data.' : 'This replaces ALL the data on this device.'} Your current data is kept as a restore point, so you can undo it in Settings.
          </p>
          {err && <p className="small warn-text">{err}</p>}
          <div className="btn-row">
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={apply} disabled={phase === 'applying'}>
              {phase === 'applying' ? 'Working…' : welcome ? 'Use this data' : 'Replace my data'}
            </button>
            <button className="btn" onClick={onClose} disabled={phase === 'applying'}>
              Cancel
            </button>
          </div>
        </>
      )}
      {phase === 'done' && (
        <>
          <p>Done. Your data is now on this device.</p>
          <button className="btn btn-primary btn-xl" onClick={() => location.reload()}>
            Continue
          </button>
        </>
      )}
    </Shell>
  )
}

export default function TransferDialog({ mode, onClose }: { mode: 'send' | 'receive'; onClose: () => void }) {
  return mode === 'send' ? <Send onClose={onClose} /> : <Receive onClose={onClose} />
}
