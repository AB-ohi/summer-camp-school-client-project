import useTopIns from "../../../Hooks/useTopIns";
import "./Ins.css";

const PopularInstructors = () => {
  const [instructors, loading] = useTopIns("");
  const popularInstructors = instructors.filter((instructor) => instructor.category === "popular");

  return (
    <section className="home-instructors home-section">
      <div className="home-section-heading">
        <span>LEARN FROM THE BEST</span>
        <h2>Meet your music guides</h2>
        <p>Passionate teachers ready to help you find your sound and reach your goals.</p>
      </div>
      {loading ? (
        <div className="home-loading" role="status">Loading instructors...</div>
      ) : popularInstructors.length ? (
        <div className="instructor-grid">
          {popularInstructors.slice(0, 3).map((instructor) => (
            <article className="instructor-card" key={instructor._id}>
              <div className="instructor-image"><img src={instructor.image} alt={instructor.name} loading="lazy" /></div>
              <div className="instructor-info">
                <span>MELODY INSTRUCTOR</span>
                <h3>{instructor.name}</h3>
                <p>Here to make learning music inspiring, welcoming, and fun.</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="home-empty">Our featured instructors will be here soon.</p>
      )}
    </section>
  );
};

export default PopularInstructors;
