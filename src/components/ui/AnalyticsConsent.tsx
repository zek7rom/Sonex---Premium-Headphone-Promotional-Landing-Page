import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { getConsent, hasAnalytics, initAnalytics, setConsent } from '../../lib/analytics'
import { Button } from './Button'
export function AnalyticsConsent({ requested, onClose }: { requested: boolean; onClose: () => void }) {
  const [initial, setInitial] = useState(() => hasAnalytics() && !getConsent())
  useEffect(() => { initAnalytics() }, [])
  const configured = hasAnalytics()
  if (!initial && !requested) return null
  const choose = (value: 'accepted' | 'declined') => { setConsent(value); setInitial(false); onClose() }
  return <section className="consent-bar" aria-label="Analytics preferences"><div><h2>{configured ? 'Your listening. Your choice.' : 'Analytics is switched off.'}</h2><p>{configured ? 'Allow optional Google Analytics to help understand this demo’s usage? Your newsletter email is never included.' : 'No measurement ID is configured. This site does not load Google Analytics. Your shopping bag is stored only in this browser.'}</p></div><div className="consent-actions">{configured ? <><Button variant="outline" onClick={() => choose('declined')}>Decline</Button><Button onClick={() => choose('accepted')}>Accept analytics</Button></> : <Button onClick={onClose}>Got it</Button>}<button className="icon-button" aria-label="Dismiss analytics preferences" onClick={() => { setInitial(false); onClose() }}><X size={18} /></button></div></section>
}
