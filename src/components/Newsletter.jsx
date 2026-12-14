import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  return (
    <div className="newsletter">
      <h2>Få veckans bakverk i inkorgen</h2>
      {done ? (
        <p>Tack! Vi hör av oss snart.</p>
      ) : (
        <div className="newsletter-form">
          <input
            aria-label="E-postadress för nyhetsbrev"
            placeholder="Din e-postadress"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="btn btn-primary" type="button" onClick={() => email && setDone(true)}>Prenumerera</button>
        </div>
      )}
    </div>
  )
}
