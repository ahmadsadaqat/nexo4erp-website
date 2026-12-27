import ContactHero, { Postmark } from './ContactHero'
import InquiryForm from './InquiryForm'
import styles from './contact.module.css'

export default function ContactPage() {
  return (
    <main className={`nx-directory ${styles.page}`}>
      <ContactHero />
      <section id="contact-form" aria-labelledby="form-heading" className={`nx-panel ${styles.message}`}>
        <div className={styles.intro}>
          <h2 id="form-heading">Send us<br />a <span>message.</span></h2>
          <p>Fields marked with * are required.</p>
          <Postmark />
        </div>
        <InquiryForm />
      </section>
    </main>
  )
}
