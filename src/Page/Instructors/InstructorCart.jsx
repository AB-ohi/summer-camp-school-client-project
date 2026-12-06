const InstructorCart = ({ instructor }) => (
  <article className="instructor-directory-card">
    <div className="instructor-directory-image">
      <img src={instructor.image} alt={`${instructor.name || "Music instructor"}`} loading="lazy" />
    </div>
    <div className="instructor-directory-info">
      <span>MELODY INSTRUCTOR</span>
      <h3>{instructor.name || "Music instructor"}</h3>
      <p>{instructor.email}</p>
    </div>
  </article>
);

export default InstructorCart;
