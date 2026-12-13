import ToolLogo from './ToolLogo'

const groups = [
  { title: 'Security Operations', code: 'SOC', items: ['Microsoft Sentinel', 'Splunk', 'Elastic / ELK', 'Splunk SOAR (Phantom)', 'Incident Investigation', 'Alert Triage & Escalation'] },
  { title: 'Endpoint, Email & Data Security', code: 'XDR', items: ['Microsoft Defender XDR', 'CrowdStrike', 'Sophos', 'Countercept', 'Proofpoint', 'Office 365', 'Symantec DLP', 'Proofpoint DLP'] },
  { title: 'Cloud & Identity Security', code: 'CLD', items: ['Microsoft Azure', 'AWS', 'Google Cloud Platform', 'Microsoft Entra ID', 'Wiz', 'Prisma Cloud', 'Identity Protection'] },
  { title: 'Network & Infrastructure Security', code: 'NET', items: ['Fortinet', 'Palo Alto', 'Forcepoint', 'Imperva DAM', 'Cisco Security', 'Cisco Umbrella', 'Cisco Meraki'] },
  { title: 'Threat Analysis & Investigation', code: 'THR', items: ['Threat Intelligence', 'IOC Analysis', 'VirusTotal', 'ANY.RUN', 'Hatching Triage', 'Intezer', 'urlscan.io', 'CyberChef', 'AbuseIPDB', 'MXToolbox', 'Assemblyline'] },
  { title: 'Security Frameworks & Analytics', code: 'GRC', items: ['KQL', 'Log Analytics', 'MITRE ATT&CK', 'Cyber Kill Chain', 'PCI Compliance', 'Detection Engineering', 'Alert Tuning'] },
]
const mark = (name: string) => {
  const words = name.replace(/[^a-zA-Z0-9 ]/g, ' ').trim().split(/\\s+/)
  return (words.length > 1 ? words.map(word => word[0]).join('') : name.slice(0, 2)).slice(0, 3).toUpperCase()
}
function Skills() {
  return (
    <section id="skills" className="portfolio-section skills-section">
      <div className="section-heading">
        <p className="section-eyebrow">CAPABILITIES & TECHNOLOGIES / 03</p>
        <h2>Skills & <span>Technologies</span></h2>
        <p>A practical toolkit built around security operations, threat detection and enterprise protection.</p>
      </div>
      <div className="section-grid skills-grid">
        {groups.map((group, index) => (
          <article className="portfolio-card skill-card" key={group.title}>
            <div className="skill-card-heading"><span className="skill-group-mark">{group.code}</span><span className="skill-index">0{index + 1}</span></div>
            <h3>{group.title}</h3>
            <div className="skill-tags">
              {group.items.map(item => <span className="skill-tag" key={item}><ToolLogo name={item} fallback={mark(item)} />{item}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
export default Skills
