const contacts = [
  { label: 'Email', mark: '@', value: 'ndharshan20@gmail.com', href: 'mailto:ndharshan20@gmail.com', tone: 'blue' },
  { label: 'LinkedIn', mark: 'in', value: 'Connect professionally', href: 'https://www.linkedin.com/in/dharshan-n-22234819a/', tone: 'teal' },
  { label: 'GitHub', mark: 'GH', value: 'Explore public projects', href: 'https://github.com/dharshan-sec', tone: 'violet' },
  { label: 'TryHackMe', mark: 'THM', value: 'View learning profile', href: 'https://tryhackme.com/p/dharshansec', tone: 'teal' },
]
function Contact() {
  return (
    <section id="contact" className="portfolio-section section-alt contact-section">
      <div className="section-heading">
        <p className="section-eyebrow">LET'S CONNECT / 08</p>
        <h2>Let's build a <span>safer digital world.</span></h2>
        <p>Open to connecting with cybersecurity professionals, teams and people working toward a more secure digital world.</p>
      </div>
      <div className="contact-grid">
        {contacts.map(item => (
          <a className={`portfolio-card contact-card contact-${item.tone}`} href={item.href} target={item.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" key={item.label} aria-label={`${item.label}: ${item.value}`}>
            <span className="contact-icon">{item.mark}</span><span className="card-kicker">{item.label}</span><strong>{item.value}</strong><span className="text-link">{item.label === 'Email' ? 'Send a message' : 'Open profile'} ↗</span>
          </a>
        ))}
      </div>
    </section>
  )
}
export default Contact
