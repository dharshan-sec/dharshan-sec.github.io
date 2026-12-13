import BrandMark from './BrandMark'
const earlyCareer = [
  { role: 'Process Associate Intern', company: 'Quzera Web Technologies Pvt Ltd', period: 'December 2020 – June 2022', mark: 'Q', details: ['Web scraping and data extraction', 'Master-data management and confidential-data processing', 'Social-media data extraction, trend and pattern analysis'] },
  { role: 'Data Research Analyst · Part-time', company: 'Ace Overseas Education Consultants', period: 'May 2021 – August 2021', mark: 'AO', details: ['Worked with master data, reporting environments and data sources', 'Processed approximately 100 data entries per day', 'Supported email marketing activities'] },
  { role: 'Campus Ambassador', company: 'Internshala', period: 'June 2021 – August 2021', mark: 'IS', details: ['Promoted internship and training opportunities', 'Conducted seminars at college', 'Represented Internshala during a college fest'] },
  { role: 'Campus Ambassador', company: 'Internshala', period: 'September 2020 – November 2020', mark: 'IS', details: ['Promoted internship and training resources', 'Helped peers discover learning and career opportunities', 'Represented Internshala within the campus community'] },
]
function Internships() {
  return (
    <section id="internships" className="portfolio-section internships-section">
      <div className="section-heading">
        <p className="section-eyebrow">FOUNDATIONS & EARLY EXPERIENCE / 07</p>
        <h2>Internships & <span>Early Career</span></h2>
        <p>Earlier roles that helped build my foundations in research, data handling, communication and professional collaboration.</p>
      </div>
      <div className="early-career-list">
        {earlyCareer.map((item, index) => (
          <article className="portfolio-card early-career-card" key={`${item.company}-${item.period}`}>
            <div className="early-career-identity"><BrandMark name={item.company} mark={item.mark} tone={index % 2 ? 'teal' : 'blue'} /><span className="early-index">0{index + 1}</span></div>
            <div className="early-career-top"><div><h3>{item.role}</h3><p className="early-company">{item.company}</p></div><span className="credential-status">{item.period}</span></div>
            <ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}
export default Internships
