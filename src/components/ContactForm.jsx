import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: 'Color grading',
    message: '',
  })

  const [status, setStatus] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const update = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })
  }

  const submit = async (event) => {
    event.preventDefault()

    setIsSubmitting(true)
    setStatus('')

    try {
      const response = await fetch(
        'https://formspree.io/f/mdezlrly',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            ...form,
            _replyto: form.email,
            _subject: `New enquiry from ${form.name}`,
            recipient: site.email,
          }),
        }
      )

      if (response.ok) {
        setStatus('success')
        setForm({
          name: '',
          email: '',
          service: 'Color grading',
          message: '',
        })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>
        Your name
        <input
          required
          name="name"
          value={form.name}
          onChange={update}
          placeholder="How should I address you?"
        />
      </label>

      <label>
        Email address
        <input
          required
          type="email"
          name="email"
          value={form.email}
          onChange={update}
          placeholder="you@example.com"
        />
      </label>

      <label>
        What are you looking for?
        <select
          name="service"
          value={form.service}
          onChange={update}
        >
          <option>Color grading</option>
          <option>Color correction</option>
          <option>Look development</option>
          <option>Photography</option>
          <option>Something else</option>
        </select>
      </label>

      <label>
        Tell me a little about it
        <textarea
          required
          name="message"
          value={form.message}
          onChange={update}
          rows="5"
          placeholder="The project, the feeling, the visual direction..."
        />
      </label>

      <button
        className="button button-dark"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'SENDING...' : 'SEND ENQUIRY'}
        <ArrowUpRight size={16} />
      </button>

      {status === 'success' && (
        <p className="form-note">
          Thank you! Your enquiry has been sent successfully.
        </p>
      )}

      {status === 'error' && (
        <p className="form-note">
          Something went wrong. Please try again or email us directly at {site.email}.
        </p>
      )}
    </form>
  )
}