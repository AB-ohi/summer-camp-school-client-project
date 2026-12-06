import "./Benefits.css";

const benefits = [
  {
    number: "01",
    title: "Build real skills",
    text: "Follow a clear path from first notes to confident playing. Expert guidance and steady practice help you grow your technique, coordination, and musical understanding.",
    image: "https://i.ibb.co/VxTYQnG/side-view-female-musician-home-writing-song-while-playing-acoustic-guitar-23-2148890857.jpg",
    alt: "Musician writing a song while playing acoustic guitar",
    tag: "Learn with purpose",
  },
  {
    number: "02",
    title: "Express yourself",
    text: "Music gives you a way to share what words cannot. Explore your own sound, play the songs you love, and make every lesson your own.",
    image: "https://i.ibb.co/6Rn6swm/front-view-young-male-sitting-with-guitar-red-wall-music-performance-musician-color-applause-play-li.jpg",
    alt: "Guitarist performing for an audience",
    tag: "Find your sound",
  },
  {
    number: "03",
    title: "Grow your confidence",
    text: "Every new chord and completed song is progress you can feel. Build confidence through practice, encouragement, and the joy of sharing music with others.",
    image: "https://i.ibb.co/2vq8KSt/guy-playing-drums-stroking-with-drumsticks.jpg",
    alt: "Drummer practicing on a drum kit",
    tag: "Celebrate progress",
  },
];

const Benefits = () => (
  <section className="home-benefits home-section">
    <div className="home-section-heading">
      <span>MORE THAN MUSIC LESSONS</span>
      <h2>Good things happen when you play</h2>
      <p>Music can shape how you learn, feel, and connect with the world around you.</p>
    </div>
    <div className="benefits-list">
      {benefits.map((benefit) => (
        <article className="benefit-row" key={benefit.number}>
          <div className="benefit-image-wrap">
            <img src={benefit.image} alt={benefit.alt} loading="lazy" />
            <span>{benefit.tag}</span>
          </div>
          <div className="benefit-copy">
            <span className="benefit-number">{benefit.number}</span>
            <h3>{benefit.title}</h3>
            <p>{benefit.text}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Benefits;
