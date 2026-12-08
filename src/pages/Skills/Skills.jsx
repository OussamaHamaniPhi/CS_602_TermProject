function Skills() {
  return (
    <section className="panel page-content">
      <h1>Skills</h1>
      <p>
        These are technologies I use in my work, coursework, and personal
        projects, from web interfaces to backend APIs and testing.
      </p>

      <table className="skills-table">
        <caption>Languages, libraries, and tools from my development experience.</caption>
        <thead>
          <tr><th scope="col">Category</th><th scope="col">Skills</th></tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Languages</th>
            <td>JavaScript, TypeScript, C#, C++, Python, SQL, HTML, CSS</td>
          </tr>
          <tr>
            <th scope="row">Frameworks and libraries</th>
            <td>React, React Native, Redux, .NET, Node.js, Express</td>
          </tr>
          <tr>
            <th scope="row">Databases and services</th>
            <td>MongoDB, MySQL, Firebase</td>
          </tr>
          <tr>
            <th scope="row">Web APIs</th>
            <td>REST APIs, Fetch API, Canvas API</td>
          </tr>
          <tr>
            <th scope="row">Testing</th>
            <td>Jest, React Testing Library, MSTest</td>
          </tr>
          <tr>
            <th scope="row">Tools</th>
            <td>Git, GitHub, Docker, Postman, Figma, Photoshop, Visual Studio, Linux, Bash</td>
          </tr>
        </tbody>
      </table>
    </section>
  )
}

export default Skills
