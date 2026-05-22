import React, { useState } from 'react';
import './Contact.css';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const Contact: React.FC = () => {
  const [form, setForm] = useState<FormData>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = 'El nombre es requerido';
    if (!form.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Email inválido';
    }
    if (!form.message.trim()) newErrors.message = 'El mensaje es requerido';
    if (form.message.trim().length < 10) newErrors.message = 'El mensaje debe tener al menos 10 caracteres';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStatus('sent');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="contact section" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title" className="section-title">Contacto</h2>
        <p className="section-subtitle">
          ¿Tienes un proyecto en mente? Hablemos y hagámoslo realidad
        </p>

        <div className="contact__grid">
          {/* Info */}
          <div className="contact__info">
            <h3 className="contact__info-title">Trabajemos juntos</h3>
            <p className="contact__info-text">
              Estoy disponible para proyectos freelance, posiciones full-time y colaboraciones.
              No dudes en escribirme, respondo en menos de 24 horas.
            </p>

            <div className="contact__channels">
              <a href="mailto:alex@ejemplo.com" className="contact__channel" aria-label="Enviar email">
                <div className="contact__channel-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div>
                  <span className="contact__channel-label">Email</span>
                  <span className="contact__channel-value">alex@ejemplo.com</span>
                </div>
              </a>

              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact__channel" aria-label="Perfil de LinkedIn">
                <div className="contact__channel-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                </div>
                <div>
                  <span className="contact__channel-label">LinkedIn</span>
                  <span className="contact__channel-value">linkedin.com/in/alexgarcia</span>
                </div>
              </a>

              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact__channel" aria-label="Perfil de GitHub">
                <div className="contact__channel-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                </div>
                <div>
                  <span className="contact__channel-label">GitHub</span>
                  <span className="contact__channel-value">github.com/alexgarcia</span>
                </div>
              </a>
            </div>

            <div className="contact__availability">
              <span className="contact__availability-dot" aria-hidden="true" />
              <span>Disponible para nuevos proyectos</span>
            </div>
          </div>

          {/* Form */}
          <div className="contact__form-wrapper">
            {status === 'sent' ? (
              <div className="contact__success" role="alert">
                <div className="contact__success-icon" aria-hidden="true">✅</div>
                <h3>¡Mensaje enviado!</h3>
                <p>Gracias por contactarme. Te responderé pronto.</p>
                <button className="contact__success-btn" onClick={() => setStatus('idle')}>
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate aria-label="Formulario de contacto">
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label htmlFor="name" className="contact__label">Nombre *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      className={`contact__input ${errors.name ? 'contact__input--error' : ''}`}
                      placeholder="Tu nombre"
                      autoComplete="name"
                      aria-required="true"
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && <span id="name-error" className="contact__error" role="alert">{errors.name}</span>}
                  </div>

                  <div className="contact__field">
                    <label htmlFor="email" className="contact__label">Email *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      className={`contact__input ${errors.email ? 'contact__input--error' : ''}`}
                      placeholder="tu@email.com"
                      autoComplete="email"
                      aria-required="true"
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && <span id="email-error" className="contact__error" role="alert">{errors.email}</span>}
                  </div>
                </div>

                <div className="contact__field">
                  <label htmlFor="subject" className="contact__label">Asunto</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    className="contact__input"
                    placeholder="¿En qué puedo ayudarte?"
                    autoComplete="off"
                  />
                </div>

                <div className="contact__field">
                  <label htmlFor="message" className="contact__label">Mensaje *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    className={`contact__textarea ${errors.message ? 'contact__input--error' : ''}`}
                    placeholder="Cuéntame sobre tu proyecto..."
                    rows={5}
                    aria-required="true"
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && <span id="message-error" className="contact__error" role="alert">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  className="contact__submit"
                  disabled={status === 'sending'}
                  aria-busy={status === 'sending'}
                >
                  {status === 'sending' ? (
                    <>
                      <span className="contact__spinner" aria-hidden="true" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar mensaje
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <line x1="22" y1="2" x2="11" y2="13"/>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
