import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AudioLines } from "lucide-react";
import { AuthContext } from "../provider/AuthProvider";
import "./PrivetRoute.css";

const PrivetRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return (
      <main className="private-route-loading" role="status" aria-live="polite">
        <div className="private-loading-card">
          <div className="private-loading-brand"><AudioLines size={22} /><span>MELODY</span></div>
          <div className="private-loading-animation" aria-hidden="true">
            <i /><i /><i /><i /><i />
          </div>
          <h1>Getting your space ready</h1>
          <p>Securely checking your sign-in...</p>
          <div className="private-loading-track" aria-hidden="true"><span /></div>
        </div>
      </main>
    );
  }

  if (user) return children;

  return <Navigate to="/login" state={{ from: location }} replace />;
};

export default PrivetRoute;
