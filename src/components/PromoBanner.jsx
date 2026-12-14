import { useState } from 'react'

export default function PromoBanner() {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <aside className="promo animate__animated animate__fadeInDown" aria-label="Veckans erbjudande">
      <span>☕ Veckans erbjudande: Kaffe + kanelbulle för 59 kr! Gäller t.o.m. söndag.</span>
      <button className="promo-close" type="button" aria-label="Stäng erbjudandet" onClick={() => setVisible(false)}>✕</button>
    </aside>
  )
}
