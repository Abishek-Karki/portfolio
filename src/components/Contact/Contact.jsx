import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaGlobe, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt, FaPaperPlane } from 'react-icons/fa';
import './Contact.css';

const contactItems = [
  { icon: <FaEnvelope />, label: 'Email', value: 'abisekkarki345@gmail.com', href: 'mailto:abisekkarki345@gmail.com' },
  { icon: <FaMapMarkerAlt />, label: 'Location', value: 'Kathmandu, Nepal' },
  { icon: <FaGithub />, label: 'GitHub', value: 'github.com/Abishek-Karki', href: 'https://github.com/Abishek-Karki' },
  { icon: <FaLinkedinIn />, label: 'LinkedIn', value: 'linkedin.com/in/abisek-karki-b821143ba', href: 'https://www.linkedin.com/in/abisek-karki-b821143ba' },
  { icon: <FaGlobe />, label: 'Portfolio Website', value: 'Coming soon' },
  { icon: <FaPhoneAlt />, label: 'Phone', value: '9821780714', href: 'tel:9821780714' },
];

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const { name, email, subject, message } = formData;
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${encodeURIComponent(message)}`;

    // EmailJS integration can be added here by replacing the mailto flow with emailjs.send().
    window.location.href = `mailto:abisekkarki345@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    setStatus('Your email app is opening with the message ready to send.');
  };

  return (
    <section id="contact" className="contact">
      <div className="section-container">
        <p className="section-kicker">Contact</p>
        <h2 className="section-title">Let us build something useful.</h2>
        <p className="section-lead">
          I am open to learning opportunities, collaboration, and conversations about frontend development.
        </p>

        <div className="contact__grid">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            {contactItems.map((item) => {
              const content = (
                <>
                  <span>{item.icon}</span>
                  <div>
                    <h3>{item.label}</h3>
                    <p>{item.value}</p>
                  </div>
                </>
              );

              return item.href ? (
                <a className="contact__item glass-card" href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" key={item.label}>
                  {content}
                </a>
              ) : (
                <article className="contact__item glass-card" key={item.label}>
                  {content}
                </article>
              );
            })}
          </motion.div>

          <motion.form
            className="contact__form glass-card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <label>
              Name
              <input name="name" type="text" value={formData.name} onChange={handleChange} required placeholder="Your name" />
            </label>
            <label>
              Email
              <input name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="you@example.com" />
            </label>
            <label>
              Subject
              <input name="subject" type="text" value={formData.subject} onChange={handleChange} required placeholder="Project or opportunity" />
            </label>
            <label>
              Message
              <textarea name="message" rows="6" value={formData.message} onChange={handleChange} required placeholder="Tell me about it" />
            </label>
            <button className="primary-button" type="submit">
              <FaPaperPlane aria-hidden="true" /> Send Message
            </button>
            {status && <p className="contact__status" role="status">{status}</p>}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
