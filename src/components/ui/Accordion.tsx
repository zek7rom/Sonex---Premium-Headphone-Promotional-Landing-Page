import { useId, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
export function Accordion({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const reduced = useReducedMotion()
  return <div className={'accordion' + (open ? ' expanded' : '')}><h3><button id={id + '-trigger'} aria-expanded={open} aria-controls={id + '-content'} onClick={() => setOpen(!open)}>{question}{open ? <Minus size={20} aria-hidden="true" /> : <Plus size={20} aria-hidden="true" />}</button></h3>
    <m.div id={id + '-content'} role="region" aria-labelledby={id + '-trigger'} inert={!open} aria-hidden={!open} initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.25 }}><p>{answer}</p></m.div>
  </div>
}
