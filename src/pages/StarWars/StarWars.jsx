const photos = [
  {
    name: 'Darth Vader',
    image: '/images/star-wars/darth-vader.jpg',
    alt: 'Darth Vader wearing his black helmet in a dark animated scene',
    width: 960,
    height: 540,
    source: 'https://www.starwars.com/databank/darth-vader',
  },
  {
    name: 'R2-D2',
    image: '/images/star-wars/r2-d2.jpg',
    alt: 'The blue and white droid R2-D2 standing in tall grass',
    width: 951,
    height: 536,
    source: 'https://www.starwars.com/databank/r2-d2',
  },
  {
    name: 'C-3PO',
    image: '/images/star-wars/c-3po.jpg',
    alt: 'The golden protocol droid C-3PO',
    width: 951,
    height: 536,
    source: 'https://www.starwars.com/databank/c-3po',
  },
  {
    name: 'BB-8',
    image: '/images/star-wars/bb-8.jpg',
    alt: 'The round orange and white droid BB-8 beside the smaller droid D-O',
    width: 882,
    height: 496,
    source: 'https://www.starwars.com/databank/bb-8',
  },
  {
    name: 'Millennium Falcon',
    image: '/images/star-wars/millennium-falcon.jpg',
    alt: 'The Millennium Falcon flying through hyperspace',
    width: 960,
    height: 540,
    source: 'https://www.starwars.com/databank/millennium-falcon',
  },
  {
    name: 'Stormtroopers',
    image: '/images/star-wars/stormtroopers.jpg',
    alt: 'Three Imperial stormtroopers wearing white armor',
    width: 960,
    height: 541,
    source: 'https://www.starwars.com/databank/stormtroopers',
  },
]

function StarWars() {
  return (
    <section className="panel page-content">
      <h1>Star Wars Gallery</h1>
      <p>
        I'm a Star Wars fan, so I put together some of my favorite characters,
        droids, and a famous spaceship from the series. Each image links to its
        official Databank page.
      </p>
      <p>Images: StarWars.com / Lucasfilm.</p>

      {/* Both galleries use the same responsive grid styles. */}
      <div className="gallery-grid">
        {photos.map((photo) => (
          <figure key={photo.name}>
            <img src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
            <figcaption>
              <h2>{photo.name}</h2>
              <a href={photo.source} target="_blank" rel="noreferrer">Source: StarWars.com</a>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default StarWars
