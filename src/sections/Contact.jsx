// Contact section: dark green full-width layout with copyable email, social links,
// resume download button, validated Formspree contact form and compact footer.
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { contactContent } from '../content.js';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

// Simple email format check for client-side form validation.
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function Contact() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'failed'
  const [statusMessage, setStatusMessage] = useState('');
  const [copyState, setCopyState] = useState('idle'); // 'idle' | 'copied' | 'failed'

  // Fade and rise section content on scroll (skipped for reduced motion).
  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const blocks = content.querySelectorAll('[data-contact-reveal]');

      gsap.fromTo(
        blocks,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
            refreshPriority: -1,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  // Copies email address to clipboard with a clear label confirmation.
  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contactContent.email);
      setCopyState('copied');
      setTimeout(() => setCopyState('idle'), 2500);
    } catch {
      setCopyState('failed');
      setTimeout(() => setCopyState('idle'), 2500);
    }
  }

  function validateForm() {
    const nextErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      nextErrors.name = contactContent.form.errors.nameRequired;
    }

    if (!trimmedEmail) {
      nextErrors.email = contactContent.form.errors.emailRequired;
    } else if (!isValidEmail(trimmedEmail)) {
      nextErrors.email = contactContent.form.errors.emailInvalid;
    }

    if (!trimmedMessage) {
      nextErrors.message = contactContent.form.errors.messageRequired;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  // Sends form data directly to Formspree using the ID stored in content.js.
  async function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) {
      setStatus('idle');
      setStatusMessage('');
      return;
    }

    const formId = (contactContent.formspreeId || '').trim();
    if (!formId || formId === 'YOUR_FORMSPREE_ID') {
      setStatus('failed');
      setStatusMessage(contactContent.form.statusNotConfigured);
      return;
    }

    setStatus('sending');
    setStatusMessage(contactContent.form.statusSending);

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      if (response.ok) {
        setStatus('sent');
        setStatusMessage(contactContent.form.statusSent);
        setName('');
        setEmail('');
        setMessage('');
        setErrors({});
      } else {
        setStatus('failed');
        setStatusMessage(contactContent.form.statusFailed);
      }
    } catch {
      setStatus('failed');
      setStatusMessage(contactContent.form.statusFailed);
    }
  }

  const copyLabel =
    copyState === 'copied'
      ? contactContent.copiedButtonLabel
      : copyState === 'failed'
        ? contactContent.copyFailedLabel
        : contactContent.copyButtonLabel;

  return (
    <section id={contactContent.id} ref={sectionRef} className="contact-section">
      <div ref={contentRef} className="container contact-inner">
        <header className="contact-header" data-contact-reveal>
          <h2 className="contact-heading">{contactContent.title}</h2>
          <p className="contact-subtitle">{contactContent.subtitle}</p>
        </header>

        <div className="contact-grid">
          {/* Left column: email + copy, social links and resume download */}
          <div className="contact-info" data-contact-reveal>
            <div className="contact-group">
              <p className="contact-label">{contactContent.emailLabel}</p>
              <a href={`mailto:${contactContent.email}`} className="contact-email">
                {contactContent.email}
              </a>
              <div>
                <button
                  type="button"
                  className="button-pill contact-btn-outline contact-copy-btn"
                  onClick={handleCopyEmail}
                >
                  {copyLabel}
                </button>
              </div>
            </div>

            <div className="contact-group">
              <p className="contact-label">{contactContent.linksLabel}</p>
              <ul className="contact-links">
                {contactContent.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="contact-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <a
                href={contactContent.resumeUrl}
                className="button-pill contact-btn-solid"
                download
              >
                {contactContent.resumeLabel}
              </a>
            </div>
          </div>

          {/* Right column: validated Formspree contact form */}
          <form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            data-contact-reveal
          >
            <div className="contact-field">
              <label htmlFor="contact-name" className="contact-field-label">
                {contactContent.form.nameLabel}
              </label>
              <input
                id="contact-name"
                type="text"
                className={`contact-input ${errors.name ? 'is-invalid' : ''}`}
                placeholder={contactContent.form.namePlaceholder}
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  if (errors.name) {
                    setErrors((prev) => ({ ...prev, name: '' }));
                  }
                }}
              />
              {errors.name && <p className="contact-error">{errors.name}</p>}
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email" className="contact-field-label">
                {contactContent.form.emailLabel}
              </label>
              <input
                id="contact-email"
                type="email"
                className={`contact-input ${errors.email ? 'is-invalid' : ''}`}
                placeholder={contactContent.form.emailPlaceholder}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (errors.email) {
                    setErrors((prev) => ({ ...prev, email: '' }));
                  }
                }}
              />
              {errors.email && <p className="contact-error">{errors.email}</p>}
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message" className="contact-field-label">
                {contactContent.form.messageLabel}
              </label>
              <textarea
                id="contact-message"
                rows="5"
                className={`contact-input contact-textarea ${errors.message ? 'is-invalid' : ''}`}
                placeholder={contactContent.form.messagePlaceholder}
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  if (errors.message) {
                    setErrors((prev) => ({ ...prev, message: '' }));
                  }
                }}
              />
              {errors.message && <p className="contact-error">{errors.message}</p>}
            </div>

            <div className="contact-submit-row">
              <button
                type="submit"
                className="button-pill contact-btn-solid"
                disabled={status === 'sending'}
              >
                {status === 'sending'
                  ? contactContent.form.sendingButtonLabel
                  : contactContent.form.submitButtonLabel}
              </button>
            </div>

            {statusMessage && (
              <p
                className={`contact-status ${status === 'failed' ? 'is-failed' : ''}`}
                role="status"
                aria-live="polite"
              >
                {statusMessage}
              </p>
            )}
          </form>
        </div>

        {/* Minimal footer inside the dark green Contact band */}
        <footer className="contact-footer" data-contact-reveal>
          <p className="contact-copyright">{contactContent.footer.copyright}</p>
          <a href={contactContent.footer.backToTopHref} className="contact-top-link">
            {contactContent.footer.backToTopLabel} ↑
          </a>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
