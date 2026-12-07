import { Icon } from './Icon'
import { SITE } from '@/lib/site'

export function ContactCard() {
  return (
    <section className="contact-card">
      <div className="contact-icon"><Icon name="lifebuoy" size={26} /></div>
      <div>
        <h2>Still need help?</h2>
        <p>Our team reads every message and usually replies within one business day.</p>
      </div>
      <a className="btn btn-primary" href={`mailto:${SITE.supportEmail}`}>Email support</a>
    </section>
  )
}
