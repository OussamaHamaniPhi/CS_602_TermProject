import { Link } from 'react-router-dom'

const pages = [
  { id: 'about', title: 'About Me', description: 'My background and interests' },
  { id: 'experience', title: 'Experience', description: 'Career and education' },
  { id: 'projects', title: 'Projects', description: 'Applications I have built' },
  { id: 'skills', title: 'Skills', description: 'My technical expertise' },
  { id: 'challenge', title: 'Challenge Me', description: 'Play the 10-Second Challenge' },
  { id: 'contact', title: 'Contact', description: 'Get in touch' },
  { id: 'channels', title: 'My Favorite Programming Channels', description: 'Creators I enjoy learning from' },
  { id: 'gallery', title: 'Gallery', description: 'Explore photos of Morocco' },
  { id: 'star-wars', title: 'Star Wars Gallery', description: 'Characters, droids, and spaceships' },
]

function Home() {
  return (
    <>
      <section className="panel introduction" aria-labelledby="home-title">
        <div>
          <h1 id="home-title">Oussama Hamani</h1>
          <p className="professional-title">Software Engineer</p>
          <p className="intro-text">
            I'm a software engineer at Philips and a master's student at Boston
            University. I enjoy building useful, user-friendly web applications.
          </p>

          <div className="profile-links">
            {/* Download the local PDF included with the project. */}
            <a className="button primary" href="/Oussama-Hamani-Resume.pdf" download>
              Download resume
            </a>
            <a className="button" href="https://github.com/Oussamahamani/" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="button" href="https://www.linkedin.com/in/oussama-hamani/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <img className="profile-photo" src="/images/oussama.jpg" alt="Oussama Hamani" width="168" height="168" />
      </section>

      {/* Link each card to its page without reloading the site. */}
      <nav className="page-grid" aria-label="Portfolio pages">
        {pages.map((page) => (
          <Link className="panel page-card" to={'/' + page.id} key={page.id}>
            <img className="page-icon" src={'/icons/' + page.id + '.svg'} alt="" width="24" height="24" />
            <h2>{page.title}</h2>
            <p>{page.description}</p>
          </Link>
        ))}
      </nav>
    </>
  )
}

export default Home
