import { useState } from 'react'
import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import { Icon } from './Icons.jsx'

const empty = { name: '', email: '', subject: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name (at least 2 characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject (at least 3 characters).'
  if (v.message.trim().length < 10) e.message = 'Write a message of at least 10 characters.'
  return e
}

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const change = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value })
    setDone(false)
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) { document.getElementById(first)?.focus(); return }
    const body = `${values.message}\n\n- ${values.name} (${values.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`
    setDone(true)
    setValues(empty)
  }

  const field = (name, label, type = 'text') => {
    const props = { id: name, name, value: values[name], onChange: change, 'aria-invalid': !!errors[name], 'aria-describedby': `${name}-err` }
    return (
      <div className="field">
        <label htmlFor={name}>{label}</label>
        {type === 'textarea' ? <textarea rows="5" {...props} /> : <input type={type} {...props} />}
        <p id={`${name}-err`} className="error" role="alert">{errors[name]}</p>
      </div>
    )
  }

  return (
    <section id="contact" className="section container" aria-labelledby="contact-title">
      <Reveal><h2 id="contact-title" className="title">Let's Build Something Together</h2></Reveal>
      <div className="contact">
        <Reveal className="contact__info">
          <p className="contact__lead">Have an idea or a project in mind? Reach out through any of these, or use the form.</p>
          <ul>
            <li><a className="glass method" href={`mailto:${profile.email}`}><span className="icon-tile"><Icon name="mail" size={22} /></span><span><small>Email</small><b>{profile.email}</b></span></a></li>
            <li><a className="glass method" href={profile.github} target="_blank" rel="noopener noreferrer"><span className="icon-tile"><Icon name="github" size={22} /></span><span><small>GitHub</small><b>github.com/chandru20071108-code</b></span></a></li>
            <li><a className="glass method" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><span className="icon-tile"><Icon name="linkedin" size={22} /></span><span><small>LinkedIn</small><b>linkedin.com/in/chandru-s-19721b382</b></span></a></li>
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <form className="glass form" onSubmit={submit} noValidate>
            {field('name', 'Name')}
            {field('email', 'Email', 'email')}
            {field('subject', 'Subject')}
            {field('message', 'Message', 'textarea')}
            <button type="submit" className="btn btn--primary">Send Message</button>
            <p className="note" role="status">
              {done
                ? 'Your email app should now open with this message ready to send.'
                : 'This form is frontend-only. There is no backend, so sending opens your email app with the message filled in.'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
