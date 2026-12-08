const photos = [
  {
    name: 'Chefchaouen',
    image: '/images/gallery/chefchaouen.jpg',
    alt: 'Blue and white buildings on the hillside in Chefchaouen',
    width: 960,
    height: 360,
    source: 'https://www.visitmorocco.com/en/travel/chefchaouen',
  },
  {
    name: 'Marrakech',
    image: '/images/gallery/marrakech.jpg',
    alt: 'Koutoubia Mosque minaret with birds flying over Marrakech',
    width: 960,
    height: 360,
    source: 'https://www.visitmorocco.com/en/travel/marrakech',
  },
  {
    name: 'Essaouira',
    image: '/images/gallery/essaouira.jpg',
    alt: 'Illuminated coastal buildings and stone walls in Essaouira at night',
    width: 960,
    height: 382,
    source: 'https://www.visitmorocco.com/en/travel/essaouira-mogador',
  },
  {
    name: 'Ouarzazate region',
    image: '/images/gallery/ouarzazate.jpg',
    alt: 'Kasbah Amridil and palm trees with mountains in the background',
    width: 960,
    height: 400,
    source: 'https://www.visitmorocco.com/en/travel/ouarzazate-zagora-tinghir-hollywood-africa',
  },
  {
    name: 'Merzouga',
    image: '/images/gallery/merzouga.jpg',
    alt: 'A desert camp beside sand dunes under a starry sky near Merzouga',
    width: 960,
    height: 382,
    source: 'https://www.visitmorocco.com/en/travel/errachidia-midelt-merzouga',
  },
  {
    name: 'Fez',
    image: '/images/gallery/fez.jpg',
    alt: 'Stone arches of the Marinid Tombs overlooking Fez',
    width: 960,
    height: 382,
    source: 'https://www.visitmorocco.com/en/travel/fez',
  },
]

function Gallery() {
  return (
    <section className="panel page-content">
      <h1>Gallery</h1>
      <p>
        I'm originally from Morocco and enjoy traveling. This collection shows
        some of the cities, landscapes, and architecture of my home country.
      </p>
      <p>Photos sourced from Visit Morocco, Morocco's official tourism website.</p>

      {/* Use local images and link each caption to its original source page. */}
      <div className="gallery-grid">
        {photos.map((photo) => (
          <figure key={photo.name}>
            <img src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
            <figcaption>
              <h2>{photo.name}</h2>
              <a href={photo.source} target="_blank" rel="noreferrer">Source: Visit Morocco</a>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default Gallery
