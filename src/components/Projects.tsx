const projects = [
  {
    title: 'Cybersecurity Learning Journey',
    type: 'PUBLIC GITHUB REPOSITORY',
    description: 'A public record of structured cybersecurity learning, notes and practical progress.',
    tags: ['Cybersecurity', 'Learning', 'Documentation'],
    link: 'https://github.com/dharshan-sec/cybersecurity-learning-journey',
    label: 'Explore repository',
    mark: 'GH',
  },
  {
    title: 'Cybersecurity Portfolio Website',
    type: 'PERSONAL PROJECT',
    description: 'A professional portfolio presenting my cybersecurity experience, technical capabilities, learning journey and security leadership ambitions.',
    tags: ['React', 'TypeScript', 'Vite'],
    link: 'https://github.com/dharshan-sec',
    label: 'View GitHub profile',
    mark: '</>',
  },
  {
    title: 'TryHackMe Learning Profile',
    type: 'HANDS-ON SECURITY LEARNING',
    description: 'A learning profile documenting practical cybersecurity development through guided rooms and hands-on security exercises.',
    tags: ['Hands-on Labs', 'Cybersecurity', 'Continuous Learning'],
    link: 'https://tryhackme.com/p/dharshansec',
    label: 'View TryHackMe profile',
    mark: 'THM',
  },
]
function Projects() {
  return (
    <section id="projects" className="portfolio-section section-alt projects-section">
      <div className="section-heading">
        <p className="section-eyebrow">PRACTICAL WORK & CONTINUOUS LEARNING / 04</p>
        <h2>Projects & <span>Learning</span></h2>
        <p>Public work and learning activity that document continued development in cybersecurity.</p>
      </div>
      <div className="section-grid project-grid">
        {projects.map((project, index) => (
          <article className="portfolio-card project-card" key={project.title}>
            <div className="project-visual"><span>{project.mark}</span><i>0{index + 1} / PROJECT</i></div>
            <p className="card-kicker">{project.type}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="skill-tags">{project.tags.map(tag => <span className="skill-tag" key={tag}>{tag}</span>)}</div>
            <a className="text-link" href={project.link} target="_blank" rel="noreferrer">{project.label} ↗</a>
          </article>
        ))}
      </div>
    </section>
  )
}
export default Projects
