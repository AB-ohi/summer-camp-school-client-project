import { useContext, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  AudioLines,
  BookOpen,
  ChevronLeft,
  CreditCard,
  GraduationCap,
  House,
  Library,
  LogOut,
  Menu,
  Plus,
  Users,
  X,
} from "lucide-react";
import useAdmin from "../../Hooks/useAdmin";
import useInstructors from "../../Hooks/useInstructors";
import { AuthContext } from "../../provider/AuthProvider";
import "./DashBoard.css";

const Dashboard = () => {
  const [isAdmin] = useAdmin();
  const [isInstructor] = useInstructors();
  const { user, logOut } = useContext(AuthContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  console.log(user)

  const handleLogout = () => {
    logOut()
      .then(() => setSidebarOpen(false))
      .catch((error) => console.error("Could not log out:", error));
  };

  const role = isAdmin ? "Administrator" : isInstructor ? "Instructor" : "Student";
  const studentLinks = [
    { to: "/dashboard/mySelectedClass", label: "Selected classes", icon: Library },
    { to: "/dashboard/enrolledClasses", label: "Enrolled classes", icon: BookOpen },
    { to: "/dashboard/payment", label: "Payments", icon: CreditCard },
  ];
  const adminLinks = [
    { to: "/dashboard/manageClasses", label: "Manage classes", icon: GraduationCap },
    { to: "/dashboard/manageUsers", label: "Manage users", icon: Users },
  ];
  const instructorLinks = [
    { to: "/dashboard/addClasses", label: "Add a class", icon: Plus },
    { to: "/dashboard/myClass", label: "My classes", icon: AudioLines },
  ];

  const renderLinks = (links) => links.map(({ to, label, icon: Icon }) => (
    <NavLink
      key={to}
      to={to}
      end={to === "/"}
      onClick={() => setSidebarOpen(false)}
      className={({ isActive }) => `dashboard-link${isActive ? " is-active" : ""}`}
    >
      <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
      <span>{label}</span>
      <ChevronLeft className="dashboard-link-arrow" size={15} aria-hidden="true" />
    </NavLink>
  ));

  return (
    <div className="dashboard-layout">
      <header className="dashboard-mobile-bar">
        <button type="button" className="dashboard-menu-button" onClick={() => setSidebarOpen(true)} aria-label="Open dashboard menu">
          <Menu size={21} />
        </button>
        <span><AudioLines size={20} /> Melody</span>
        <div className="dashboard-mobile-avatar">{user?.displayName?.charAt(0) || "M"}</div>
      </header>

      {sidebarOpen && <button type="button" className="dashboard-backdrop" onClick={() => setSidebarOpen(false)} aria-label="Close dashboard menu" />}

      <aside className={`dashboard-sidebar${sidebarOpen ? " sidebar-open" : ""}`}>
        <div className="dashboard-brand-row">
          <div className="dashboard-brand-icon"><AudioLines size={22} strokeWidth={2.2} /></div>
          <div className="dashboard-brand-copy"><strong>Melody</strong><span>MUSIC ACADEMY</span></div>
          <button type="button" className="dashboard-close-button" onClick={() => setSidebarOpen(false)} aria-label="Close dashboard menu"><X size={20} /></button>
        </div>

        <div className="dashboard-profile">
          {user?.photoURL ? <img src={user.photoURL} alt="" /> : <div className="dashboard-avatar-fallback">{user?.displayName?.charAt(0) || user?.email?.charAt(0) || "M"}</div>}
          <div className="dashboard-profile-copy">
            <strong>{user?.displayName || "Music learner"}</strong>
            <span>{role}</span>
          </div>
          <span className="dashboard-status-dot" title="Signed in" />
        </div>

        <nav className="dashboard-navigation" aria-label="Dashboard navigation">
          <span className="dashboard-nav-heading">WORKSPACE</span>
          {renderLinks(isAdmin ? adminLinks : studentLinks)}
          {isInstructor && <>
            <span className="dashboard-nav-heading dashboard-nav-spaced">TEACHING</span>
            {renderLinks(instructorLinks)}
          </>}

          <span className="dashboard-nav-heading dashboard-nav-spaced">EXPLORE</span>
          {renderLinks([
            { to: "/", label: "Home", icon: House },
            { to: "/classes", label: "All classes", icon: BookOpen },
            { to: "/instructors", label: "Instructors", icon: Users },
          ])}
        </nav>

        <div className="dashboard-sidebar-footer">
          <div className="dashboard-footer-note"><span>♪</span><p>Keep learning.<br /><strong>Keep playing.</strong></p></div>
          <button type="button" onClick={handleLogout} className="dashboard-logout">
            <LogOut size={17} strokeWidth={1.8} aria-hidden="true" />
            <span>Log out</span>
          </button>
          <small>MELODY MUSIC ACADEMY</small>
        </div>
      </aside>

      <main className="dashboard-main">
        <div className="dashboard-main-topline">
          <div><span>MELODY MUSIC ACADEMY</span><h1>Your dashboard</h1></div>
          <div className="dashboard-top-profile">
            <span>{user?.displayName || user?.email}</span>
            {user?.photoURL ? <img src={user.photoURL} alt="" /> : <div>{user?.displayName?.charAt(0) || "M"}</div>}
          </div>
        </div>
        <div className="dashboard-outlet"><Outlet /></div>
      </main>
    </div>
  );
};

export default Dashboard;
