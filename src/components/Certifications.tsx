import BrandMark from './BrandMark'

const credentials = [
  { name: 'Microsoft Certified: Cybersecurity Architect Expert (SC-100)', issuer: 'Microsoft', issued: 'June 2025', mark: 'MS', tone: 'blue' as const },
  { name: 'Microsoft Certified: Security Operations Analyst Associate (SC-200)', issuer: 'Microsoft', issued: 'April 2023', mark: 'MS', tone: 'blue' as const },
  { name: 'Microsoft Certified: Identity and Access Administrator Associate (SC-300)', issuer: 'Microsoft', issued: 'June 2023', mark: 'MS', tone: 'blue' as const },
  { name: 'Microsoft Certified: Information Protection and Compliance Administrator Associate (SC-400)', issuer: 'Microsoft', issued: 'May 2023', mark: 'MS', tone: 'blue' as const },
  { name: 'SOAR Fundamentals V6 (SFv6)', issuer: 'Google Cloud Security', issued: 'October 2024', mark: 'GCP', tone: 'teal' as const },
  { name: 'SOAR Analyst', issuer: 'Google Cloud Security', issued: 'October 2024', mark: 'GCP', tone: 'teal' as const },
  { name: 'SIEM Fundamentals', issuer: 'Google Cloud Security', issued: 'October 2024', mark: 'GCP', tone: 'teal' as const },
  { name: 'Security Technical Workshop: Migrating to Microsoft Sentinel Bootcamp', issuer: 'Microsoft', issued: 'January 2024', mark: 'MS', tone: 'blue' as const },
  { name: 'Microsoft Security Immersion Completion Badge', issuer: 'Microsoft', issued: 'September 2023', mark: 'MS', tone: 'blue' as const },
  { name: 'AWS Academy Cloud Foundations', issuer: 'AWS Academy', issued: 'October 2021', mark: 'AWS', tone: 'violet' as const },
  { name: 'CCNA', issuer: 'Cisco', issued: 'February 2020', mark: 'C', tone: 'teal' as const },
  { name: 'Oracle SQL Fundamentals', issuer: 'Oracle', issued: 'September 2018', mark: 'O', tone: 'slate' as const },
]
function Certifications() {
  return (
    <section id="certifications" className="portfolio-section certification-section">
      <div className="section-heading">
        <p className="section-eyebrow">PROFESSIONAL DEVELOPMENT / 05</p>
        <h2>Certifications & <span>Achievements</span></h2>
        <p>Credentials, specialist training and recognition earned throughout my professional journey.</p>
      </div>
      <div className="credential-list">
        {credentials.map(item => (
          <article className="portfolio-card credential-card" key={item.name}>
            <BrandMark name={item.issuer} mark={item.mark} tone={item.tone} slug={item.issuer === 'Microsoft' ? 'microsoft' : item.issuer === 'Google Cloud Security' ? 'googlecloud' : item.issuer === 'AWS Academy' ? 'amazonaws' : item.issuer === 'Cisco' ? 'cisco' : item.issuer === 'Oracle' ? 'oracle' : undefined} />
            <div className="credential-copy"><h3>{item.name}</h3><p>{item.issuer}</p></div>
            {item.issued && <span className="credential-status">Issued {item.issued}</span>}
          </article>
        ))}
      </div>
      <div className="achievement-heading"><span>RECOGNITION</span><i /></div>
      <div className="section-grid achievement-grid">
        <article className="portfolio-card achievement-card"><BrandMark name="Tata Consultancy Services" mark="TCS" /><p className="card-kicker">JULY 2025</p><h3>TCS Star Performer Award</h3><p>Recognized with a Star Performer Award at Tata Consultancy Services.</p></article>
        <article className="portfolio-card achievement-card"><BrandMark name="Client Appreciation" mark="★" tone="teal" /><p className="card-kicker">CLIENT RECOGNITION</p><h3>Recurring Client Appreciation</h3><p>Received recurring written client appreciation for alert-tuning contributions that helped reduce false positives.</p></article>
      </div>
    </section>
  )
}
export default Certifications
