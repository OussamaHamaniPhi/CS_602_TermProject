const channels = [
  {
    name: 'Fireship',
    url: 'https://www.youtube.com/@Fireship',
    description: 'Quick explanations of programming concepts, web technologies, and tech news.',
  },
  {
    name: 'Net Ninja',
    url: 'https://www.youtube.com/@NetNinja',
    description: 'Step-by-step tutorials on JavaScript, React, Node.js, and other web development tools.',
  },
  {
    name: 'Hussein Nasser',
    url: 'https://www.youtube.com/@hnasr',
    description: 'Detailed explanations of backend engineering, databases, networking, and how systems work.',
  },
  {
    name: 'Coding with Lewis',
    url: 'https://www.youtube.com/@CodingWithLewis',
    description: 'Creative programming projects, coding ideas, and discussions about developer life.',
  },
  {
    name: 'Ben Awad',
    url: 'https://www.youtube.com/@bawad',
    description: 'Full-stack development, React tutorials, and experiences building software projects.',
  },
  {
    name: 'The Coding Gopher',
    url: 'https://www.youtube.com/@TheCodingGopher',
    description: 'Visual explanations of computer science, software engineering, and system design.',
  },
]

function Channels() {
  return (
    <section className="panel page-content">
      <h1>My Favorite Programming Channels</h1>
      <p>
        I enjoy learning from other developers and seeing how they approach problems.
        These are some of my favorite YouTube channels for tutorials, project ideas,
        and programming discussions.
      </p>

      {/* Display each channel with its description and YouTube link. */}
      <ul className="channel-list">
        {channels.map((channel) => (
          <li key={channel.name}>
            <h2><a href={channel.url} target="_blank" rel="noreferrer">{channel.name}</a></h2>
            <p>{channel.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Channels
