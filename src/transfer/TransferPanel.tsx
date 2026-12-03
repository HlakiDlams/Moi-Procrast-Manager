import { useEffect, useState } from 'react'
import { undoLastTransfer } from './data'
import { relayConfigured } from './relay'
import { loadRestorePoint } from './restorePoint'
import TransferDialog from './TransferDialog'

/** Settings section: move your data to another device with a one-time code. */
export default function TransferPanel() {
  const [open, setOpen] = useState<'send' | 'receive' | null>(null)
  const [undoAt, setUndoAt] = useState<string | null>(null)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    loadRestorePoint()
      .then((p) => setUndoAt(p?.at ?? null))
      .catch(() => setUndoAt(null))
  }, [open])

  async function undo() {
    if (!confirm('Put back the data this device had before the last transfer? What changed since then on this device is lost.')) return
    try {
      setMsg((await undoLastTransfer()) ? 'Restored. Reloading…' : 'Nothing to restore.')
      setTimeout(() => location.reload(), 600)
    } catch (e) {
      setMsg(e instanceof Error ? e.message : 'Could not restore.')
    }
  }

  return (
    <section className="sec">
      <h2 className="section-title">Move to another device</h2>
      <div className="card">
        <p className="muted small">
          Copy everything from this device to another one (phone to PC or back) with a one-time code. No account, nothing is stored for long, and the transfer service cannot read your data.
        </p>
        {relayConfigured ? (
          <div className="btn-row">
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setOpen('send')}>
              Send my data
            </button>
            <button className="btn" style={{ flex: 1 }} onClick={() => setOpen('receive')}>
              Receive data
            </button>
          </div>
        ) : (
          <p className="small warn-text">Transfers are not set up in this version of the app. You can still use Backup below.</p>
        )}
        {undoAt && (
          <button className="link-btn small" onClick={undo}>
            Undo the last transfer (saved {new Date(undoAt).toLocaleString('en-ZA', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })})
          </button>
        )}
        {msg && <p className="small">{msg}</p>}
      </div>
      {open && <TransferDialog mode={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
