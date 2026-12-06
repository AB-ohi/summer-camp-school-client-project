import useClasses from "../../../Hooks/useClasses";
import ClassCart from "./ClassCart";
import "./ClassCart.css";

const TopClass = () => {
  const [classes, loading] = useClasses("");
  const popularClasses = classes.filter((cls) => cls.category === "popular");

  return (
    <section className="home-classes home-section">
      <div className="home-section-heading">
        <span>START PLAYING</span>
        <h2>Find a class that moves you</h2>
        <p>Explore some of the music classes our students love most.</p>
      </div>
      {loading ? (
        <div className="home-loading" role="status">Finding your next class…</div>
      ) : popularClasses.length ? (
        <div className="home-class-grid">
          {popularClasses.slice(0, 4).map((cls) => <ClassCart key={cls._id} cls={cls} />)}
        </div>
      ) : (
        <p className="home-empty">Popular classes will appear here soon.</p>
      )}
    </section>
  );
};

export default TopClass;
