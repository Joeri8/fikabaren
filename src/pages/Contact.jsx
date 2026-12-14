import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: 'bestallning', message: '' })

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  return (
    <div className="page">
      <h1 className="page-title">Kontakta oss</h1>
      <div className="contact">
        <div>
          <p>Vill du beställa tårta, boka lokalen eller bara säga hej? Fyll i formuläret så svarar vi inom ett dygn.</p>
          {sent ? (
            <div className="success">Tack för ditt meddelande, {form.name}! Vi återkommer snart.</div>
          ) : (
            <div className="form">
              <input aria-label="Namn" placeholder="Namn" value={form.name} onChange={update('name')} />
              <input aria-label="E-post" type="email" placeholder="E-post" value={form.email} onChange={update('email')} />
              <select aria-label="Ämne" value={form.subject} onChange={update('subject')}>
                <option value="bestallning">Tårtbeställning</option>
                <option value="bokning">Boka lokalen</option>
                <option value="ovrigt">Övrigt</option>
              </select>
              <textarea aria-label="Meddelande" placeholder="Meddelande" rows={6} value={form.message} onChange={update('message')} />
              <button className="btn btn-primary" type="button" onClick={() => form.name && form.email && setSent(true)}>Skicka</button>
            </div>
          )}
        </div>
        <div>
          <p><b>Adress:</b> Kanelgatan 12, 123 45 Bullerby</p>
          <p><b>Telefon:</b> 012-345 67 89</p>
          <p><b>E-post:</b> hej@fikabaren.se</p>
          <iframe
            className="map"
            title="Karta över Fikabarens adress"
            src="https://www.google.com/maps?q=Stortorget%20Stockholm&output=embed"
          />
        </div>
      </div>
    </div>
  )
}
