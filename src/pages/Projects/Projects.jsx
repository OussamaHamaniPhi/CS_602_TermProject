// Keep each project's description, tools, image, and available links together.
const projects = [
  {
    name: 'Peerfect',
    image: '/images/projects/peerfect.jpg',
    description: 'An interview practice platform that connects people for mock interviews. It includes video calls, collaborative coding, and scheduling across time zones.',
    technologies: 'React, JavaScript, Firebase, Twilio Video, WebRTC',
    url: 'https://peerfect.net/',
  },
  {
    name: 'ApplyCount',
    image: '/images/projects/applycount.png',
    description: 'A job application tracker that connects to Gmail and organizes applications in one dashboard. It includes application statuses, progress charts, and job search analytics.',
    technologies: 'React, JavaScript, Firebase, Gmail API, Recharts',
  },
  {
    name: 'Cosmic Terror',
    image: '/images/projects/cosmic-terror.jpg',
    description: 'A space survival game built with HTML Canvas. Players dodge meteors and enemies, manage their shots, and progress through six levels with different challenges.',
    technologies: 'HTML, CSS, JavaScript, Canvas',
    url: 'https://cosmicterror.netlify.app/',
    github: 'https://github.com/Oussamahamani/cosmic-terror',
  },
  {
    name: 'PrimeCashBack Extension',
    image: '/images/projects/extension.jpg',
    description: 'A Chrome extension designed to track eligible Amazon purchases for cashback. It includes account authentication and purchase tracking within the browser.',
    technologies: 'HTML, CSS, JavaScript, React, Chrome Extension APIs',
  },
  {
    name: 'BetBatBot',
    image: '/images/projects/betbatbot2.png',
    description: 'A variation of tic-tac-toe where players bid points to place their marks. Winning bids transfer points to the other player, adding resource management to the game.',
    technologies: 'JavaScript, React, CSS, Firebase',
    url: 'https://bet-bat-bot.web.app/',
  },
  {
    name: 'Horouf',
    image: '/images/projects/horouf.jpg',
    description: 'An Arabic letter learning app with pronunciation audio and typing practice. Users can explore letter forms and adjust the vowel marks used in exercises.',
    technologies: 'HTML, CSS, JavaScript',
    url: 'https://horouf.netlify.app/',
    github: 'https://github.com/Oussamahamani/horouf',
  },
]

function Projects() {
  return (
    <section className="panel page-content">
      <h1>Projects</h1>

      {/* Display the projects as a simple list with local preview images. */}
      {projects.map((project) => (
        <article className="project-item" key={project.name}>
          <img className="project-image" src={project.image} alt={project.name + ' project preview'} width="320" height="180" loading="lazy" />
          <div>
            <h2>{project.name}</h2>
            <p>{project.description}</p>
            <p><strong>Technologies:</strong> {project.technologies}</p>
            <p className="project-links">
              {project.url && (
                <a href={project.url} target="_blank" rel="noreferrer">View project</a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer">GitHub</a>
              )}
            </p>
          </div>
        </article>
      ))}
    </section>
  )
}

export default Projects
