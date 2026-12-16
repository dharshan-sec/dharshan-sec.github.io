
import { useState } from 'react'
import { getTotalExperience } from '../utils/experience'
import './AIAssistant.css'

type Message = {
  role: 'assistant' | 'user'
  text: string
  suggestions?: string[]
}

const suggestions = [
  'Tell me about your cybersecurity experience',
  'What security tools do you work with?',
  'What are your career goals?',
  'Tell me about your certifications',
]

const profile = {
  experience:
    'I am a cybersecurity professional with over 3.7 years of SOC experience. I currently work as an L2 SOC Analyst at Tata Consultancy Services (TCS). My responsibilities include security alert investigation, threat detection, incident analysis, escalation and enterprise security monitoring.',

  tcs:
    'I currently work as an L2 SOC Analyst at Tata Consultancy Services (TCS). My work involves investigating security alerts, analysing potential threats, escalating incidents and supporting enterprise security operations. I also received the TCS Star Performer Award in July 2025.',

  currentEmployer:
    'I currently work at Tata Consultancy Services (TCS), a global IT services and consulting company.',

  currentRole:
    'I currently work in cybersecurity operations, focusing on security alert investigation, threat detection, incident analysis and escalation.',

  jobTitle:
    'My current designation is L2 SOC Analyst.',

  wpp:
    'I worked at WPP IT as a Cybersecurity Operations Analyst from October 2024 to February 2025. This was part of my professional cybersecurity experience before joining TCS. Please refer to my Experience section for further details about this role.',

  previous:
    'My previous professional experience includes working at WPP IT as a Cybersecurity Operations Analyst and at Quadrasystems.net Private Limited as a SOC Analyst. These roles contributed to my experience in security operations and incident investigation.',

  responsibilities:
    'My core responsibilities include security alert triage, investigation, threat analysis, incident escalation, log analysis, detection monitoring and supporting security operations. I also have experience with alert tuning and reducing false positives.',

  tools:
    'My technology experience spans Microsoft Sentinel, Splunk, Splunk SOAR (Phantom), Elastic Stack, Microsoft Defender XDR, CrowdStrike, Sophos, Proofpoint, Symantec DLP, AWS, Microsoft Azure, Google Cloud, Wiz and Prisma Cloud.',

  siem:
    'My SIEM experience includes Microsoft Sentinel, Splunk and Elastic Stack (ELK). These technologies support security monitoring, log analysis, alert investigation, threat detection and incident response.',

  edr:
    'My endpoint security experience includes Microsoft Defender XDR, CrowdStrike, Sophos Antivirus and Countercept. These technologies support endpoint monitoring, threat detection and investigation.',

  cloud:
    'My cloud security exposure includes AWS, Microsoft Azure and Google Cloud. I also list Wiz and Prisma Cloud among my cloud security technologies.',

  certifications:
    'My credentials include Microsoft SC-100, SC-200, SC-300 and SC-400; SOAR Fundamentals V6; SOAR Analyst; SIEM Fundamentals; AWS Academy Cloud Foundations; Cisco CCNA Routing and Switching; Oracle Database 12c SQL Fundamentals; and Microsoft security workshop and immersion credentials. Some certifications have expired. Please refer to the Certifications section for details.',

  achievements:
    'I received the TCS Star Performer Award in July 2025. I have also received recurring written client appreciation for alert-tuning work that helped reduce false positives.',

  projects:
    'You can explore my Projects section and public GitHub profile to learn about my cybersecurity learning journey and practical work. My public GitHub repository includes cybersecurity-learning-journey. I also maintain a private lab repository that is not publicly accessible.',

  tryhackme:
    'I use TryHackMe as part of my practical cybersecurity learning journey. You can visit my profile at tryhackme.com/p/dharshansec.',

  education:
    'I completed a Master of Computer Applications (MCA) and a Bachelor of Science in Computer Science (BSc CS) at Ramakrishna Mission Vidyalaya College of Arts & Science.',

  internships:
    'My early career experience includes a Process Associate internship at Quzera Web Technologies, Campus Ambassador experience with Internshala and Data Research Analyst experience at Ace Overseas Education Consultants.',

  goals:
    'My long-term ambition is to progress into cybersecurity leadership, eventually working towards a Chief Information Security Officer (CISO) role. I am interested in security architecture, governance, risk management, strategic security planning and enterprise-wide security leadership.',

  ciso:
    'A CISO is responsible for an organisation’s overall information security strategy, governance, risk management, security operations and resilience. My long-term goal is to develop the technical, strategic and leadership capabilities required to progress towards this role.',

  contact:
    'You can connect with me through LinkedIn at linkedin.com/in/dharshan-n-22234819a, explore my work on GitHub at github.com/dharshan-sec, or reach me by email at ndharshan20@gmail.com.',
}

function getResponse(question: string): string {
  const q = question.toLowerCase().trim()

  const has = (...words: string[]) =>
    words.some((word) => q.includes(word))

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(q)) {
    return 'Hello! Welcome to my cybersecurity portfolio. I am the Cyber Intelligence Assistant. Feel free to ask about my professional experience, security technologies, achievements, projects or career goals.'
  }

  if (has('thank', 'thanks')) {
    return 'You are welcome! Feel free to explore the rest of my cybersecurity portfolio.'
  }

  if (has('contact', 'email', 'linkedin', 'reach me', 'get in touch')) {
    return profile.contact
  }

  if (has('ciso', 'chief information security officer')) {
    return profile.ciso
  }

  if (
    has(
      'career goal',
      'career ambition',
      'leadership',
      'future plan',
      'long-term goal',
      'ambition',
      'why ciso',
      'become a ciso',
      'suitable for leadership',
      'security leadership',
      'future ambition',
      'where do you see yourself',
      'leadership position'
    )
  ) {
    return profile.goals
  }

  if (has('achievement', 'award', 'appreciation', 'recognition', 'star performer')) {
    return profile.achievements
  }

  if (has('certification', 'certificate', 'credential', 'sc-100', 'sc-200', 'sc-300', 'sc-400', 'ccna')) {
    return profile.certifications
  }

  if (has('tryhackme', 'try hack me')) {
    return profile.tryhackme
  }

  if (has('github', 'project', 'portfolio project')) {
    return profile.projects
  }

  if (has('internship', 'intern', 'early career')) {
    return profile.internships
  }

  if (has('education', 'degree', 'college', 'university', 'mca', 'bsc', 'study', 'studied', 'where did you study')) {
    return profile.education
  }

  if (
    has(
      'responsibilit',
      'daily work',
      'day-to-day work',
      'job role',
      'job responsibility',
      'what do you do',
      'what does your work involve',
      'typical day',
      'daily activities',
      'work on a daily basis',
      'incident investigation',
      'alert investigation',
      'how do you investigate'
    )
  ) {
    return profile.responsibilities
  }

  if (has('job title', 'designation', 'what is your title')) {
    return profile.jobTitle
  }

  if (
    has(
      'which companies',
      'companies have you worked',
      'companies did you work',
      'list your companies',
      'previous companies',
      'work history',
      'career history',
      'where have you worked',
      'name the companies',
      'organisations have you worked',
      'organizations have you worked',
      'your employers'
    )
  ) {
    return 'I have worked with three organisations during my professional career: Tata Consultancy Services (TCS) as an L2 SOC Analyst, WPP IT as a Cybersecurity Operations Analyst, and Quadrasystems.net Private Limited as a SOC Analyst. Please refer to my Experience section for details of each role.'
  }

  if (
    has(
      'how many years',
      'years of experience',
      'total experience',
      'how long have you worked',
      'cybersecurity experience duration'
    )
  ) {
    return `I have ${getTotalExperience()} of professional experience in Security Operations, including alert investigation, threat analysis, incident escalation and enterprise security monitoring.`
  }

  if (has('current employer', 'who employs you', 'which company employs')) {
    return profile.currentEmployer
  }

  if (has('current role', 'current job', 'present role', 'what do you do currently')) {
    return profile.currentRole
  }

  if (
    has(
      'where do you work',
      'where do you currently work',
      'currently work',
      'current company',
      'which company do you work',
      'working at'
    )
  ) {
    return profile.currentEmployer
  }

  if (has('tcs', 'tata consultancy')) {
    return profile.tcs
  }

  if (has('wpp')) {
    return profile.wpp
  }

  if (has('quadrasystems', 'previous company', 'previous employer')) {
    return profile.previous
  }

  if (has('siem', 'sentinel', 'splunk', 'elastic', 'elk', 'soar', 'phantom')) {
    return profile.siem
  }

  if (has('edr', 'xdr', 'crowdstrike', 'defender', 'sophos', 'endpoint')) {
    return profile.edr
  }

  if (has('cloud', 'aws', 'azure', 'google cloud', 'wiz', 'prisma')) {
    return profile.cloud
  }

  if (
    has(
      'tool',
      'tools',
      'technology',
      'technologies',
      'software',
      'platform',
      'security products',
      'security solutions',
      'what products',
      'which products',
      'what do you use',
      'what technologies',
      'tools have you used',
      'security stack',
      'security toolset'
    )
  ) {
    return profile.tools
  }

  if (has('security architecture', 'architecture experience', 'security architect', 'architectural experience')) {
    return 'My professional experience is primarily in security operations, including alert investigation, threat detection, incident analysis and escalation. I am interested in developing further expertise in security architecture, secure design principles and enterprise security strategy as part of my long-term cybersecurity leadership journey. Please refer to my Skills and Experience sections for my confirmed technical background.'
  }

  if (has('experience', 'career history', 'background', 'years of experience', 'about yourself', 'about you')) {
    return profile.experience
  }

  if (has('security analyst', 'soc analyst', 'soc experience')) {
    return profile.experience
  }

  if (has('help', 'what can you do', 'what can i ask')) {
    return 'I can answer questions about my professional experience, TCS role, previous employers, SOC responsibilities, SIEM and EDR tools, cloud security, certifications, achievements, projects, education, internships and career ambitions.'
  }

  return 'Thanks for your question! I can currently provide information about my cybersecurity experience, TCS and previous roles, security tools, certifications, achievements, projects, education and CISO ambitions. Try asking about one of these topics.'
}

function getSuggestions(question: string): string[] {
  const q = question.toLowerCase()

  if (q.includes('experience') || q.includes('career history')) {
    return [
      'What are your current responsibilities?',
      'Which companies have you worked for?',
      'What security tools do you use?',
    ]
  }

  if (q.includes('tool') || q.includes('siem') || q.includes('sentinel')) {
    return [
      'Tell me about your EDR experience',
      'What is your cloud security experience?',
      'How do you investigate security alerts?',
    ]
  }

  if (q.includes('certification') || q.includes('credential')) {
    return [
      'Tell me about your achievements',
      'What are your career goals?',
      'What is your educational background?',
    ]
  }

  if (q.includes('goal') || q.includes('ciso') || q.includes('leadership')) {
    return [
      'What skills are important for a CISO?',
      'Tell me about your security experience',
      'What is your experience with security architecture?',
    ]
  }

  return [
    'Tell me about my cybersecurity experience',
    'What security tools do I work with?',
    'What are my career goals?',
  ]
}

function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: 'Hello! I am the Cyber Intelligence Assistant. Welcome to my portfolio. How can I help you explore my cybersecurity journey?',
    },
  ])

  const clearChat = () => {
    setMessages([
      {
        role: 'assistant',
        text: 'Hello! I am the Cyber Intelligence Assistant. Welcome to my portfolio. How can I help you explore my cybersecurity journey?',
      },
    ])
    setInput('')
  }

  // Limit input length and chat history to prevent unbounded growth.
  const sendMessage = (question: string) => {
    const trimmed = question.trim().slice(0, 500)
    if (!trimmed) return

    const answer = getResponse(trimmed)
    const followUps = getSuggestions(trimmed)

    setMessages((previous): Message[] => {
      const updated: Message[] = [
        ...previous,
        { role: 'user', text: trimmed },
        {
          role: 'assistant',
          text: answer,
          suggestions: followUps,
        },
      ]

      return updated.slice(-50)
    })

    setInput('')
  }

  return (
    <div className="ai-assistant">
      {isOpen && (
        <section className="ai-chat-window" aria-label="Cyber Intelligence Assistant">
          <header className="ai-chat-header">
            <div className="ai-avatar">
              <span>AI</span>
              <i />
            </div>

            <div className="ai-header-text">
              <strong>Cyber Intelligence</strong>
              <span>PORTFOLIO ASSISTANT</span>
            </div>

            <button
              className="ai-clear"
              onClick={clearChat}
              aria-label="Clear chat"
              title="Clear chat"
              type="button"
            >
              ↻
            </button>
          </header>

          <div className="ai-chat-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div key={index}>
                <div
                  className={`ai-message ${message.role === 'user' ? 'user-message' : 'assistant-message'}`}
                >
                  {message.text}
                </div>

                {message.role === 'assistant' && message.suggestions && (
                  <div className="ai-follow-up">
                    {message.suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => sendMessage(suggestion)}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {messages.length === 1 && (
            <div className="ai-suggestions">
              <span>EXPLORE THE PROFILE</span>
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => sendMessage(suggestion)}
                >
                  {suggestion}
                  <span>↗</span>
                </button>
              ))}
            </div>
          )}

          <form
            className="ai-chat-input"
            onSubmit={(event) => {
              event.preventDefault()
              sendMessage(input)
            }}
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={500}
              placeholder="Ask about my profile..."
              aria-label="Message the portfolio assistant"
            />

            <button type="submit" aria-label="Send message" disabled={!input.trim()}>
              ↑
            </button>
          </form>

          <div className="ai-disclaimer">
            PORTFOLIO ASSISTANT · PROFILE-BASED RESPONSES
          </div>
        </section>
      )}

      <button
        className={`ai-launcher ${isOpen ? 'ai-launcher-active' : ''}`}
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? 'Close AI assistant' : 'Open AI assistant'}
        aria-expanded={isOpen}
        type="button"
      >
        {isOpen ? (
          <span className="ai-launcher-close">×</span>
        ) : (
          <>
            <span className="ai-orb">
              <i />
              <i />
              <i />
              <b>AI</b>
            </span>
            <span className="ai-launcher-label">ASK AI</span>
          </>
        )}
      </button>
    </div>
  )
}

export default AIAssistant
