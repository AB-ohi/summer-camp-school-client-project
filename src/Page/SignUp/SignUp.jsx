import { Link, useLocation, useNavigate } from "react-router-dom";
import "../Login/Login.css";
import "./SignUp.css";
import { useForm } from "react-hook-form";
import { useContext, useState } from "react";
import SocialLogin from "../Login/SocialLogin";
import Swal from "sweetalert2";
import { reload } from "firebase/auth";
import { AuthContext } from "../../provider/AuthProvider";

const SignUp = () => {
  const { register, handleSubmit } = useForm();
  const { createUser, updateUserProfile } = useContext(AuthContext);
  const [passwordError, setPasswordError] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const onSubmit = (data) => {
    setPasswordError("");
    if (data.password !== data.confirmPassword) {
      setPasswordError("Your passwords do not match.");
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    if (!passwordRegex.test(data.password)) {
      setPasswordError("Use at least 6 characters, including an uppercase letter, a number, and a special character.");
      return;
    }

    createUser(data.email, data.password)
      .then(({ user }) => updateUserProfile(data.name, data.photoURL).then(() => user))
      .then(async (user) => {
        const saveUser = { name: data.name, email: data.email, image: data.photoURL };
        await fetch("https://summer-camp-school-server-project-ab-ohi.vercel.app/users", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(saveUser),
        });
        return user;
      })
      .then((user) => {
        Swal.fire({ icon: "success", title: "Account created!", text: "Welcome to Melody Music Academy.", showConfirmButton: false, timer: 1500 });
        navigate(from, { replace: true });
        reload(user);
      })
      .catch((error) => {
        Swal.fire({ icon: "error", title: "Could not create account", text: error.message });
      });
  };

  return (
    <main className="login-page signup-page">
      <section className="login-shell signup-shell">
        <aside className="login-visual">
          <div className="login-visual-top">
            <img src="https://i.ibb.co/pb7sgpd/Artboard-1-2x.png" alt="" />
            <span>Melody Music Academy</span>
          </div>
          <div className="login-visual-copy">
            <span className="login-eyebrow">YOUR MUSIC JOURNEY BEGINS</span>
            <h1>Find your rhythm. Make it yours.</h1>
            <p>Build your skills, discover your sound, and grow with a community that loves music.</p>
          </div>
          <img className="login-illustration" src="https://i.ibb.co/VmvhF9R/9-2x.png" alt="Illustration of a musician playing guitar" />
          <span className="login-visual-note">A little practice. A lot of music.</span>
        </aside>

        <section className="login-form-side signup-form-side">
          <div className="login-form-wrap signup-form-wrap">
            <div className="login-mobile-brand">
              <img src="https://i.ibb.co/pb7sgpd/Artboard-1-2x.png" alt="" />
              <span>Melody Music Academy</span>
            </div>
            <div className="login-heading signup-heading">
              <span className="login-eyebrow">A NEW CHAPTER STARTS HERE</span>
              <h2>Create your account</h2>
              <p>Join Melody and start making room for music.</p>
            </div>

            <SocialLogin className="login-google" />
            <div className="login-divider"><span>or create an account with email</span></div>

            <form onSubmit={handleSubmit(onSubmit)} className="login-form signup-form">
              <label htmlFor="signup-name">Full name</label>
              <input id="signup-name" type="text" placeholder="Your name" autoComplete="name" required {...register("name")} />

              <label htmlFor="signup-email">Email address</label>
              <input id="signup-email" type="email" placeholder="you@example.com" autoComplete="email" required {...register("email")} />

              <label htmlFor="signup-password">Password</label>
              <input id="signup-password" type="password" placeholder="Create a password" autoComplete="new-password" required {...register("password")} />

              <label htmlFor="signup-confirm-password">Confirm password</label>
              <input id="signup-confirm-password" type="password" placeholder="Enter your password again" autoComplete="new-password" required {...register("confirmPassword")} />

              <label htmlFor="signup-photo">Profile photo URL <span className="signup-optional">Optional</span></label>
              <input id="signup-photo" type="url" placeholder="https://example.com/photo.jpg" {...register("photoURL")} />
              {passwordError && <p className="signup-error" role="alert">{passwordError}</p>}

              <button type="submit" className="login-submit">Create account <span aria-hidden="true">→</span></button>
            </form>

            <p className="login-register">Already have an account? <Link to="/login">Sign in</Link></p>
          </div>
        </section>
      </section>
    </main>
  );
};

export default SignUp;
