import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', service: 'Colour grading', message: '' })
  const update = event => setForm({ ...form, [event.target.name]: event.target.value })
  const submit = event => {
    event.preventDefault()
    const subject = encodeURIComponent(`Colour project enquiry from ${form.name} — ${form.service}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\n${form.message}`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>Your name<input required name="name" value={form.name} onChange={update} placeholder="How should I address you?" /></label>
      <label>Email address<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" /></label>
      <label>What are you looking for?
        <select name="service" value={form.service} onChange={update}>
          <option>Colour grading</option><option>Colour correction</option><option>Look development</option><option>Something else</option>
        </select>
      </label>
      <label>Tell me a little about it<textarea required name="message" value={form.message} onChange={update} rows="5" placeholder="The project, the feeling, the visual direction..." /></label>
      <button className="button button-dark" type="submit">SEND ENQUIRY <ArrowUpRight size={16} /></button>
      <p className="form-note">This opens your email app with the enquiry prepared.</p>
    </form>
  )
}
