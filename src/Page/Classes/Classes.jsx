import { useEffect, useState } from "react";
import ClassCaet from "./ClassCaet";
import "./Classes.css";

const Classes = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://summer-camp-school-server-project-ab-ohi.vercel.app/classes", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Could not load classes. Please try again.");
        return response.json();
      })
      .then((data) => setClasses(Array.isArray(data) ? data : []))
      .catch((fetchError) => {
        if (fetchError.name !== "AbortError") setError(fetchError.message || "Something went wrong. Please try again.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  return (
    <main className="classes-page">
      <section className="classes-hero">
        <img src="https://i.ibb.co/QJkQf93/music-trendy-banner-vector.jpg" alt="Music classes at Melody Music Academy" />
        <div className="classes-hero-copy">
          <span>MAKE SPACE FOR MUSIC</span>
          <h1>Find your next class</h1>
          <p>Explore instruments, meet your teacher, and start learning at your own pace.</p>
        </div>
      </section>

      <section className="classes-content">
        <div className="classes-heading">
          <span>EXPLORE THE ACADEMY</span>
          <h2>Classes for every rhythm</h2>
          <p>{classes.length} {classes.length === 1 ? "class" : "classes"} to discover</p>
        </div>
        {loading ? (
          <div className="classes-state" role="status">Loading classes...</div>
        ) : error ? (
          <div className="classes-state classes-state-error" role="alert">{error}</div>
        ) : classes.length ? (
          <div className="classes-grid">{classes.map((cls) => <ClassCaet key={cls._id} cls={cls} />)}</div>
        ) : (
          <div className="classes-state">No classes are available right now.</div>
        )}
      </section>
    </main>
  );
};

export default Classes;
