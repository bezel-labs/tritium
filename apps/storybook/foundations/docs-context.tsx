import { readActiveContext, useTokenVersion } from './token-environment'
import './foundations.css'

/** Shows which Bezel context is active. preview.tsx applies it, on docs pages as well as stories. */
export function ActiveContext() {
  useTokenVersion()

  return <p className="foundations foundations-context">Context: {readActiveContext()}</p>
}
