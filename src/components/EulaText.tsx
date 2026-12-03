import { EULA, EULA_EFFECTIVE } from './eula'

/** The full agreement as text. Used in the agreement screen and in Privacy and EULA. */
export default function EulaText() {
  return (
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
  )
}
