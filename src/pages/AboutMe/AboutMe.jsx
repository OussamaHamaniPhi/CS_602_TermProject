function AboutMe() {
  return (
    <section className="panel page-content">
      <h1>About Me</h1>

      <div className="about-layout">
        <div>
          <section>
            <h2>My background</h2>
            <p>
              I'm originally from Morocco. After moving to the United States,
              I joined a coding bootcamp. That was where I fell in love with
              programming and began working toward a career in software development.
            </p>
          </section>

          <section>
            <h2>Career and education</h2>
            <p>
              From March 2022 to June 2025, I worked as a Software Engineer
              Teaching Fellow at PerScholas. I helped students learn full-stack
              development, supported hands-on coding sessions, and reviewed
              their code. I also developed an internal grading tool to make
              the evaluation process more efficient.
            </p>
            <p>
              Since July 2025, I've been a software engineer at Philips, working
              on patient monitoring software. My work includes building
              interfaces with React and TypeScript, moving legacy C# interfaces
              to the web, and developing C# .NET APIs.
            </p>
            <p>
              Alongside my career, I earned an associate degree in computer
              science at Bunker Hill Community College and a bachelor's degree
              in computer science at Western Governors University. I'm now
              pursuing a master's degree at Boston University.
            </p>
          </section>

          <section>
            <h2>Outside of work</h2>
            <p>
              Outside of work and school, I enjoy reading, soccer, and traveling.
              I also like playing board games and video games. My favorite game
              is Catan.
            </p>
          </section>
        </div>

        <figure className="about-photo">
          <img src="/images/oussama-travel.jpeg" alt="Oussama Hamani standing among stone ruins during a trip" width="720" height="960" />
          <figcaption>A photo from my travels.</figcaption>
        </figure>
      </div>
    </section>
  )
}

export default AboutMe
