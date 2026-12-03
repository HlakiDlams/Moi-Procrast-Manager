import { EULA_EFFECTIVE } from './eula'
import { PRIVACY } from './privacy'
import Rich from './Rich'

/** The full privacy policy as text. */
export default function PrivacyText({ heading = true }: { heading?: boolean }) {
  return (
    <div className="legal-body">
      {heading && (
        <>
          <h3 style={{ marginTop: 0 }}>Un-procrast-inator: Privacy Policy</h3>
          <p className="muted small">HFactor543 Studios · Effective {EULA_EFFECTIVE}</p>
        </>
      )}
      {PRIVACY.map((sec) => (
        <section key={sec.title}>
          <h3>{sec.title}</h3>
          {sec.body.map((b, i) =>
            typeof b === 'string' ? (
              <p key={i}>
                <Rich text={b} />
              </p>
            ) : (
              <ul key={i}>
                {b.map((li) => (
                  <li key={li}>
                    <Rich text={li} />
                  </li>
                ))}
              </ul>
            ),
          )}
        </section>
      ))}
    </div>
  )
}
