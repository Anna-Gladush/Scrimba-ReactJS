export default function Entry({img, title, country, googleMapsLink, dates, text}) {
  return (
    <article className="journal-entry">
      <div className="main-image-container">
          <img 
            src={img.src} 
            alt={img.alt}  
            className="main-image"
          />
      </div>
      <div className="info-container">
        <img 
          src="src/assets/marker.png" 
          alt="map marker icon" 
          className="marker"
        />
        <span className="country">{country}</span>
        <a href={googleMapsLink}>View on Google Maps</a>
        <h2 className="entry-title">{title}</h2>
        <p className="trip-dates">{dates}</p>
        <p className="entry-text">{text}</p>
      </div>

    </article>
  )
}