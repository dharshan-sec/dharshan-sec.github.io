const footerLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dharshan-n-22234819a/' },
  { label: 'GitHub', href: 'https://github.com/dharshan-sec' },
  { label: 'TryHackMe', href: 'https://tryhackme.com/p/dharshansec' },
  { label: 'Email', href: 'mailto:ndharshan20@gmail.com' },
]
function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="footer-brand" href="#home"><span>D</span><strong>DHARSHAN N</strong></a>
        <p>Security operations today. Security leadership tomorrow.</p>
        <nav aria-label="Footer links">{footerLinks.map(link => <a key={link.label} href={link.href} target={link.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">{link.label}</a>)}</nav>
        <small>© {new Date().getFullYear()} Dharshan N. All rights reserved.</small>
      </div>
    </footer>
  )
}
export default Footer
