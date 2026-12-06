const ClassCart = ({ cls }) => (
  <article className="home-class-card">
    <div className="home-class-image">
      <img src={cls.image} alt={`${cls.name} class`} loading="lazy" />
      <span>Popular class</span>
    </div>
    <div className="home-class-info">
      <h3>{cls.name}</h3>
      <p>Discover the joy of learning, practicing, and playing music with supportive instructors.</p>
      <div className="home-class-meta">
        {(cls.instructorName || cls.instructor) && <span>By {cls.instructorName || cls.instructor}</span>}
        {cls.price != null && <strong>${cls.price}</strong>}
      </div>
    </div>
  </article>
);

export default ClassCart;
