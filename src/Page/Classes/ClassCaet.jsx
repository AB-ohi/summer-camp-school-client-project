import { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../../provider/AuthProvider";

const ClassCaet = ({ cls }) => {
  const { name, image, instructor, price, _id } = cls;
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const addClassToSelected = async () => {
    if (!user?.email) {
      const result = await Swal.fire({
        icon: "info",
        title: "Sign in to select a class",
        text: "Your selected classes will be saved to your account.",
        showCancelButton: true,
        confirmButtonText: "Go to sign in",
        confirmButtonColor: "#345b9d",
      });
      if (result.isConfirmed) navigate("/login", { state: { from: location } });
      return;
    }

    try {
      const response = await fetch("https://summer-camp-school-server-project-ab-ohi.vercel.app/classSelect", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ classId: _id, name, image, instructor, price, email: user.email }),
      });
      const data = await response.json();
      if (!response.ok || !data.insertedId) throw new Error(data.message || "Could not save this class.");
      await Swal.fire({ icon: "success", title: "Class selected", text: `${name} was added to your selected classes.`, timer: 1500, showConfirmButton: false });
    } catch (error) {
      Swal.fire({ icon: "error", title: "Could not select class", text: error.message });
    }
  };

  return (
    <article className="class-directory-card">
      <div className="class-directory-image"><img src={image} alt={`${name} music class`} loading="lazy" /></div>
      <div className="class-directory-info">
        <span className="class-directory-label">MUSIC CLASS</span>
        <h3>{name}</h3>
        <p>Instructor: {instructor || "Melody Music Academy"}</p>
        <div className="class-directory-footer">
          <strong>${price}</strong>
          <button type="button" onClick={addClassToSelected}>Select class <span aria-hidden="true">&gt;</span></button>
        </div>
      </div>
    </article>
  );
};

export default ClassCaet;
