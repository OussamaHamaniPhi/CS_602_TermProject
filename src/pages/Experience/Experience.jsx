function Experience() {
  return (
    <section className="panel page-content">
      <h1>Experience</h1>

      <section className="content-section">
        <h2>Work experience</h2>

        <article className="experience-item">
          <h3>Software Engineer - Philips</h3>
          <p className="entry-date">July 2025 - Present</p>
          <ul>
            <li>Build React and TypeScript interfaces for PIC iX, a patient monitoring platform used in hospitals.</li>
            <li>Migrate legacy C# WinForms components to React and TypeScript while preserving their existing behavior.</li>
            <li>Develop C# .NET REST APIs and write unit tests with MSTest.</li>
            <li>Developed an Apple Watch proof of concept for Care Assist and presented it to engineering and development management.</li>
          </ul>
        </article>

        <article className="experience-item">
          <h3>Software Engineer Teaching Fellow - PerScholas</h3>
          <p className="entry-date">March 2022 - June 2025</p>
          <ul>
            <li>Taught full-stack development, from building interfaces to deploying backend applications.</li>
            <li>Led hands-on coding sessions and reviewed students' JavaScript, React, and backend code.</li>
          </ul>
        </article>
      </section>

      <section className="content-section">
        <h2>Education</h2>

        <article className="experience-item">
          <h3>Boston University</h3>
          <p>Master's student</p>
          <p className="entry-date">In progress</p>
        </article>

        <article className="experience-item">
          <h3>Western Governors University</h3>
          <p>Bachelor's degree in Computer Science</p>
          <p className="entry-date">April 2026</p>
        </article>

        <article className="experience-item">
          <h3>Bunker Hill Community College</h3>
          <p>Associate degree in Computer Science</p>
          <p className="entry-date">December 2024</p>
        </article>
      </section>
    </section>
  )
}

export default Experience
