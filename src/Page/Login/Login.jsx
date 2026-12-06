import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Login.css";
import { useContext } from "react";
import Swal from "sweetalert2";
import { reload } from "firebase/auth";
import { AuthContext } from "../../provider/AuthProvider";

const Login = () => {
  const { login, googleSingIn } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const handelToLogin = (event) => {
    event.preventDefault();
    const { email, password } = event.target;

    login(email.value, password.value)
      .then((result) => {
        Swal.fire({
          icon: "success",
          title: "Welcome back!",
          text: "You are now signed in.",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate(from, { replace: true });
        reload(result.user);
      })
      .catch((error) => {
        Swal.fire({ icon: "error", title: "Could not sign in", text: error.message });
      });
  };

  const HandelGoogleSingIn = () => {
    googleSingIn()
      .then((res) => {
        const loggedUser = res.user;
        const saveUser = {
          name: loggedUser.displayName,
          email: loggedUser.email,
          image: loggedUser.photoURL,
        };
        fetch("https://summer-camp-school-server-project-ab-ohi.vercel.app/users", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(saveUser),
        }).then((response) => response.json());
        navigate(from, { replace: true });
        reload(loggedUser);
      })
      .catch((error) => {
        Swal.fire({ icon: "error", title: "Google sign-in failed", text: error.message });
      });
  };

  return (
    <main className="login-page">
      <section className="login-shell">
        <aside className="login-visual">
          <div className="login-visual-top">
            <img src="https://i.ibb.co/pb7sgpd/Artboard-1-2x.png" alt="" />
            <span>Melody Music Academy</span>
          </div>
          <div className="login-visual-copy">
            <span className="login-eyebrow">FIND YOUR RHYTHM</span>
            <h1>Make room for the music in you.</h1>
            <p>Learn, practice, and grow with a community that loves music as much as you do.</p>
          </div>
          <img
            className="login-illustration"
            src="https://i.ibb.co/VmvhF9R/9-2x.png"
            alt="Illustration of a musician playing guitar"
          />
          <span className="login-visual-note">A little practice. A lot of music.</span>
        </aside>

        <section className="login-form-side">
          <div className="login-form-wrap">
            <div className="login-mobile-brand">
              <img src="https://i.ibb.co/pb7sgpd/Artboard-1-2x.png" alt="" />
              <span>Melody Music Academy</span>
            </div>
            <div className="login-heading">
              <span className="login-eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
              <h2>Welcome back</h2>
              <p>Sign in to pick up where the music left off.</p>
            </div>

            <button type="button" onClick={HandelGoogleSingIn} className="login-google">
              <img src="https://i.ibb.co/hYh0gXW/google-logo-9808.png" alt="" />
              Continue with Google
            </button>

            <div className="login-divider"><span>or sign in with email</span></div>

            <form onSubmit={handelToLogin} className="login-form">
              <label htmlFor="login-email">Email address</label>
              <input id="login-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />

              <div className="login-password-label">
                <label htmlFor="login-password">Password</label>
                <span>Secure sign in</span>
              </div>
              <input id="login-password" name="password" type="password" placeholder="Enter your password" autoComplete="current-password" required />

              <button type="submit" className="login-submit">Sign in <span aria-hidden="true">→</span></button>
            </form>

            <p className="login-register">New to Melody? <Link to="/signUp">Create an account</Link></p>
          </div>
        </section>
      </section>
    </main>
  );
};

export default Login;
