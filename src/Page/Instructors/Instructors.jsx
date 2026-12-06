import { useEffect, useState } from "react";
import InstructorCart from "./InstructorCart";
import "./Instructors.css";

const Instructors = () => {
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://summer-camp-school-server-project-ab-ohi.vercel.app/Instructors", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Could not load the instructor list.");
        return response.json();
      })
      .then((data) => setInstructors(Array.isArray(data) ? data : []))
      .catch((fetchError) => {
        if (fetchError.name !== "AbortError") setError(fetchError.message || "Something went wrong. Please try again.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  return (
    <main className="instructors-page">
      <section className="instructors-hero">
        <img src="https://i.ibb.co/r4YQcG2/Mesa-de-trabajo-1-2x.png" alt="Melody Music Academy instructors" />
        <div className="instructors-hero-copy">
          <span>THE PEOPLE BEHIND THE MUSIC</span>
          <h1>Meet our instructors</h1>
          <p>Learn from passionate musicians who are ready to help you find your sound.</p>
        </div>
      </section>

      <section className="instructors-content">
        <div className="instructors-section-heading">
          <span>LEARN WITH MELODY</span>
          <h2>Find your guide</h2>
          <p>Experienced teachers, one note at a time.</p>
        </div>

        {loading ? (
          <div className="instructors-state" role="status">Loading instructors...</div>
        ) : error ? (
          <div className="instructors-state instructors-state-error" role="alert">{error}</div>
        ) : instructors.length ? (
          <div className="instructors-grid">
            {instructors.map((instructor) => <InstructorCart key={instructor._id} instructor={instructor} />)}
          </div>
        ) : (
          <div className="instructors-state">No instructors are available right now.</div>
        )}
      </section>
    </main>
  );
};

export default Instructors;
