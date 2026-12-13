import './About.css'
import { getTotalExperience } from '../utils/experience'

const securityLogs = [
  { time: '22:41:08', type: 'DETECTION', message: 'Suspicious login activity identified', status: 'REVIEW' },
  { time: '22:41:12', type: 'ANALYSIS', message: 'Correlating authentication events', status: 'ACTIVE' },
  { time: '22:41:19', type: 'THREAT INTEL', message: 'IOC enrichment and reputation check', status: 'COMPLETE' },
  { time: '22:41:26', type: 'RESPONSE', message: 'Incident investigation workflow updated', status: 'MONITOR' },
  { time: '22:41:33', type: 'MONITORING', message: 'Endpoint telemetry under observation', status: 'ACTIVE' },
]

const focusAreas = [
  {
    number: '01',
    title: 'Security Operations',
    description: 'Incident investigation, alert triage, escalation and enterprise security monitoring.',
    tags: 'SIEM · SOAR · SOC',
  },
  {
    number: '02',
    title: 'Threat Detection',
    description: 'Detection improvement, threat analysis, alert optimization and incident response.',
    tags: 'DETECTION · IR · IOC',
  },
  {
    number: '03',
    title: 'Security Architecture',
    description: 'Developing knowledge of cloud security, identity protection, governance and enterprise security architecture.',
    tags: 'CLOUD · IDENTITY · GRC',
  },
]

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">

        <div className="about-heading">
          <p className="section-eyebrow">GET TO KNOW ME / 01</p>
          <h2>
            Beyond the alerts.
            <span> Focused on the bigger picture.</span>
          </h2>
          <p className="about-intro">
            A cybersecurity professional driven by investigation,
            intelligent detection and a broader vision for enterprise security.
          </p>
        </div>

        <div className="about-console">
          <div className="console-header">
            <div className="console-title">
              <span className="console-indicator" />
              <span>CYBER INTELLIGENCE / ACTIVITY MONITOR</span>
            </div>
            <span className="console-simulation">SIMULATED ENVIRONMENT</span>
          </div>

          <div className="console-body">
            <div className="console-summary">
              <div className="console-summary-item">
                <span className="console-label">PROFILE</span>
                <strong>SOC ANALYST</strong>
              </div>
              <div className="console-summary-item">
                <span className="console-label">EXPERIENCE</span>
                <strong>{getTotalExperience()}</strong>
              </div>
              <div className="console-summary-item">
                <span className="console-label">FOCUS</span>
                <strong>SECURITY OPERATIONS</strong>
              </div>
            </div>

            <div className="console-log-heading">
              <span>SECURITY EVENT STREAM</span>
              <span className="console-stream-status">
                <i /> STREAM ACTIVE
              </span>
            </div>

            <div className="console-logs">
              {securityLogs.map((log, index) => (
                <div
                  className="console-log"
                  key={`${log.time}-${log.type}`}
                  style={{ animationDelay: `${index * 180}ms` }}
                >
                  <span className="log-time">{log.time}</span>
                  <span className="log-type">{log.type}</span>
                  <span className="log-message">{log.message}</span>
                  <span className={`log-status status-${log.status.toLowerCase().replace(' ', '-')}`}>
                    {log.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="console-footer">
              <span>THREAT VISIBILITY</span>
              <div className="console-activity-bars" aria-label="Decorative activity visualization">
                {Array.from({ length: 30 }, (_, index) => (
                  <i key={index} style={{ animationDelay: `${index * 45}ms` }} />
                ))}
              </div>
              <span>MONITORING / ANALYSIS / RESPONSE</span>
            </div>
          </div>
        </div>

        <div className="about-profile">
          <div className="about-profile-heading">
            <p className="section-eyebrow">THE PROFESSIONAL</p>
            <h3>My journey in cybersecurity</h3>
          </div>

          <div className="about-content">
            <p>
              I am a cybersecurity professional currently working as an L2 SOC
              Analyst at Tata Consultancy Services (TCS), specializing in Security
              Operations and enterprise security monitoring.
            </p>

            <p>
              My professional experience spans security incident investigation,
              threat detection, incident response, alert optimization, and security
              operations across enterprise environments. I have hands-on experience
              with SIEM and SOAR technologies, including Microsoft Sentinel, Splunk,
              and Elastic Stack, along with endpoint security, email security, data
              loss prevention, and cloud security solutions.
            </p>

            <p>
              Throughout my career, I have focused on strengthening security
              monitoring, improving detection capabilities, reducing false-positive
              alerts, and supporting effective incident management. I also value
              collaboration, knowledge sharing, and continuous improvement in
              cybersecurity operations.
            </p>

            <p>
              I have completed Microsoft certifications covering cybersecurity architecture,
              security operations, identity and access management, and information
              protection, complemented by additional credentials in cloud security,
              SIEM, SOAR, and networking.
            </p>
          </div>
        </div>

        <div className="about-focus">
          <div className="about-focus-heading">
            <p className="section-eyebrow">AREAS OF FOCUS</p>
            <h3>Where technology meets security.</h3>
          </div>

          <div className="about-focus-grid">
            {focusAreas.map((area) => (
              <article className="focus-card" key={area.number}>
                <span className="focus-number">{area.number}</span>
                <h4>{area.title}</h4>
                <p>{area.description}</p>
                <span className="focus-tags">{area.tags}</span>
              </article>
            ))}
          </div>
        </div>

        <div className="about-leadership">
          <div className="leadership-orbit" aria-hidden="true">
            <span />
            <span />
            <span />
            <div>CISO</div>
          </div>

          <div className="leadership-content">
            <p className="section-eyebrow">THE LONG-TERM VISION</p>
            <h3>From security operations to security leadership.</h3>
            <p>
              Beyond my current technical responsibilities, I am passionate about
              understanding the broader cybersecurity landscape, including
              security architecture, governance, risk management, and strategic
              security planning.
            </p>
            <p>
              My long-term goal is to progress into cybersecurity leadership,
              contributing to enterprise security strategy and eventually taking
              on a Chief Information Security Officer (CISO) role.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default About