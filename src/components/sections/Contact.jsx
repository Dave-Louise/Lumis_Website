import { useState } from 'react'
import styles from './Contact.module.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.eyebrow}>Get In Touch</span>
          <h2 className={styles.title}>Let's build something great together</h2>
          <p className={styles.desc}>
            Have a project in mind? We'd love to hear about it.
            Drop us a message and we'll get back within 24 hours.
          </p>
          <div className={styles.info}>
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>◎</span>
              <span>hello@lumis.studio</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>◎</span>
              <span>Available globally</span>
            </div>
          </div>
        </div>

        <div className={styles.right}>
          {sent ? (
            <div className={styles.success}>
              <span className={styles.successIcon}>✓</span>
              <h3>Message sent!</h3>
              <p>We'll be in touch very soon.</p>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.field}>
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Jane Smith"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="jane@company.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="message">Tell us about your project</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="I'm looking to build..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className={styles.submit}>
                Send Message →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}