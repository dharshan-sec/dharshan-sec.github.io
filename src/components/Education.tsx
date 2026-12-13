import BrandMark from './BrandMark'
function Education() {
  return (
    <section id="education" className="portfolio-section section-alt education-section">
      <div className="section-heading">
        <p className="section-eyebrow">ACADEMIC BACKGROUND / 06</p>
        <h2>Education</h2>
        <p>Academic foundations supporting my continued growth in technology and cybersecurity.</p>
      </div>
      <div className="section-grid education-grid">
        <article className="portfolio-card education-card">
          <div className="education-top"><BrandMark name="Ramakrishna Mission Vidyalaya" mark="RMV" tone="teal" /><span>POSTGRADUATE</span></div>
          <h3>Master of Computer Applications (MCA)</h3>
          <p>Ramakrishna Mission Vidyalaya College of Arts & Science</p>
          <div className="education-period"><strong>2020</strong><i /><strong>2022</strong></div>
          <p className="education-dates">August 2020 – July 2022</p>
        </article>
        <article className="portfolio-card education-card">
          <div className="education-top"><BrandMark name="Ramakrishna Mission Vidyalaya" mark="RMV" tone="teal" /><span>UNDERGRADUATE</span></div>
          <h3>Bachelor of Science in Computer Science (BSc CS)</h3>
          <p>Ramakrishna Mission Vidyalaya College of Arts & Science</p>
          <div className="education-period"><strong>2017</strong><i /><strong>2020</strong></div>
          <p className="education-dates">June 2017 – May 2020</p>
        </article>
      </div>
    </section>
  )
}
export default Education
