import './Experience.css'
import BrandMark from './BrandMark'
import { getTotalExperience } from '../utils/experience'

function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">
        <p className="section-eyebrow">CAREER PROGRESSION / 02</p>
        <h2>Building <span>security impact.</span></h2>
        <p className="experience-intro">A progression through security operations, detection and enterprise protection.</p>
        <div className="experience-total"><span className="total-pulse" /> <span>CAREER EXPERIENCE</span><strong>{getTotalExperience()}</strong><small>Employment time, excluding career gaps</small></div>

        <div className="experience-list">
          <article className="experience-card">
            <div className="experience-company"><BrandMark name="Tata Consultancy Services" mark="TCS" tone="blue" slug="tata" /><span className="experience-track">CURRENT ROLE</span></div>
            <div className="experience-header">
              <div>
                <h3>L2 SOC Analyst</h3>
                <h4>Tata Consultancy Services (TCS)</h4>
              </div>
              <span className="experience-duration">Apr 2025 – Present</span>
            </div>

            <ul>
              <li>
                Investigate and escalate security incidents using Splunk SOAR
                and the ELK Stack across enterprise security operations.
              </li>
              <li>
                Improve alert quality through Microsoft Defender XDR
                investigation and alert tuning.
              </li>
              <li>
                Handle P1/P2 security incidents, prioritization, investigation,
                and escalation.
              </li>
              <li>
                Support email security and data protection operations using
                Proofpoint TAP, Microsoft Office 365, Symantec DLP, and
                Proofpoint DLP.
              </li>
              <li>
                Investigate security alerts across AWS, Azure, and Google Cloud,
                along with Imperva DAM and Data Risk Analytics.
              </li>
              <li>
                Support team operations through knowledge sharing and
                mentoring L1 analysts.
              </li>
            </ul>

            <p className="experience-tools">
              Technologies: Splunk SOAR, ELK, Microsoft Defender XDR,
              Proofpoint, Symantec DLP, AWS, Azure, GCP, Imperva.
            </p>
          </article>

          <article className="experience-card">
            <div className="experience-company"><BrandMark name="WPP" mark="WPP" tone="violet" slug="wpp" /><span className="experience-track">PREVIOUS ROLE</span></div>
            <div className="experience-header">
              <div>
                <h3>Cybersecurity Operations Analyst</h3>
                <h4>WPP IT</h4>
              </div>
              <span className="experience-duration">Oct 2024 – Feb 2025</span>
            </div>

            <ul>
              <li>
                Investigated and remediated endpoint security alerts using
                Sophos and Countercept.
              </li>
              <li>
                Analyzed security logs and suspicious activity to support
                threat investigation and incident resolution.
              </li>
              <li>
                Managed email security alerts involving spam, malware,
                sandbox analysis, and URL protection using Proofpoint Gateway.
              </li>
              <li>
                Performed Microsoft Defender alert triage and endpoint
                isolation as part of incident response.
              </li>
              <li>
                Used Forcepoint Firewall and threat intelligence to analyze
                indicators of compromise and support blocking actions.
              </li>
            </ul>

            <p className="experience-tools">
              Technologies: Sophos, Countercept, Proofpoint Gateway,
              Microsoft Defender, Forcepoint Firewall.
            </p>
          </article>

          <article className="experience-card">
            <div className="experience-company"><BrandMark name="Quadrasystems" mark="Q" tone="teal" /><span className="experience-track">EARLIER ROLE</span></div>
            <div className="experience-header">
              <div>
                <h3>SOC Analyst</h3>
                <h4>Quadrasystems.net Private Limited</h4>
              </div>
              <span className="experience-duration">Sep 2022 – Jun 2024</span>
            </div>

            <ul>
              <li>
                Investigated security alerts across Microsoft Entra ID
                Protection, Defender for Endpoint, Office 365, and Cloud Apps.
              </li>
              <li>
                Integrated Fortinet firewalls and cloud services, including
                AWS, GCP, Cisco Umbrella, and Cisco AMP, into Microsoft Sentinel.
              </li>
              <li>
                Onboarded servers through Azure Arc and supported security
                monitoring across cloud and network environments.
              </li>
              <li>
                Connected Cisco Meraki, SD-WAN, and Palo Alto environments
                to Microsoft Sentinel.
              </li>
              <li>
                Developed custom KQL detection rules aligned with customer
                threat models to improve security monitoring.
              </li>
            </ul>

            <p className="experience-tools">
              Technologies: Microsoft Sentinel, KQL, Microsoft Entra ID,
              Defender for Endpoint, Azure Arc, Fortinet, AWS, GCP,
              Cisco Umbrella, Cisco AMP, Cisco Meraki, Palo Alto.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Experience
