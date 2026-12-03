import { splitBold } from '../lib/inline'

/** Text with **bold** pieces. */
export default function Rich({ text }: { text: string }) {
  return <>{splitBold(text).map((p, i) => (p.bold ? <b key={i}>{p.text}</b> : p.text))}</>
}
