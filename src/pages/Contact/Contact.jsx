import { useState } from 'react'

function Contact() {
  const [error, setError] = useState('')

  function openEmail(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name').trim()
    const email = data.get('email').trim()
    const message = data.get('message').trim()

    if (!name || !message) {
      setError('Please enter your name and a message.')
      return
    }

    setError('')
    // Prepare a draft for the visitor to send from Gmail.
    const subject = encodeURIComponent(`Portfolio message from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)

    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=Oussamahamani.dev@gmail.com&su=${subject}&body=${body}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="panel page-content">
      <h1>Contact</h1>
      <p>
        Get in touch about software development, projects, or collaboration.
        You can email me at{' '}
        <a href="mailto:Oussamahamani.dev@gmail.com">Oussamahamani.dev@gmail.com</a>.
      </p>
      <p className="profile-links">
        <a href="https://github.com/Oussamahamani/" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/oussama-hamani/" target="_blank" rel="noreferrer">LinkedIn</a>
      </p>

      <div className="content-section">
        <form className="contact-form" onSubmit={openEmail}>
          <div>
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} required />
          </div>
          <div>
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required />
          </div>
          <div>
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows={6} maxLength={4000} required />
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button primary" type="submit">Open in Gmail</button>
        </form>
      </div>
    </section>
  )
}

export default Contact
