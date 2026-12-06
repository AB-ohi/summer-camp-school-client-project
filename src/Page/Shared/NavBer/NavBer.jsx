import { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../../../provider/AuthProvider";
import useAdmin from "../../../Hooks/useAdmin";
import useInstructors from "../../../Hooks/useInstructors";
import { Menu, X, ChevronDown, LogOut } from "lucide-react";

const NavBer = () => {
  const { user, logOut } = useContext(AuthContext);
  const [isAdmin] = useAdmin();
  const [isInstructors] = useInstructors();
  const [mobileMenu, setMobileMenu] = useState(false);

  // const handleLogout = () => {
  //   logOut()
  //     .then(() => setMobileMenu(false))
  //     .catch((error) => console.log(error));
  // };

  const dashboardPath = isAdmin
    ? "/dashboard/manageUsers"
    : isInstructors
    ? "/dashboard/addClasses"
    : "/dashboard/mySelectedClass";

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Instructors", path: "/instructors" },
    { name: "Classes", path: "/classes" },
  ];

  const linkClass = ({ isActive }) =>
    `text-[14px] font-medium tracking-wide transition-colors duration-200 ${
      isActive
        ? "text-[#B66A43]"
        : "text-[#35404A] hover:text-[#B66A43]"
    }`;

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#F9F8F4]/95 backdrop-blur-md border-b border-[#E9E5DC]">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <nav className="h-[82px] flex items-center justify-between">

          {/* Brand */}
          <Link
            to="/"
            className="flex items-center shrink-0"
            onClick={() => setMobileMenu(false)}
          >
            <img
              src="https://i.ibb.co/0X4M8TP/Mesa-de-trabajo-1-copia-2x.png"
              alt="Music Academy"
              className="w-[105px] object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={linkClass}
              >
                {item.name}
              </NavLink>
            ))}

            {user && (
              <NavLink to={dashboardPath} className={linkClass}>
                Dashboard
              </NavLink>
            )}
          </div>

          {/* Desktop User Area */}
          <div className="hidden lg:flex items-center gap-5">
            {user ? (
              <>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-[#202A33]">
                      {user.displayName || "Student"}
                    </p>
                    <p className="text-[11px] text-[#85877F]">
                      Welcome back
                    </p>
                  </div>

                  <img
                    src={
                      user.photoURL ||
                      "https://img.freepik.com/free-vector/businessman-character-avatar-isolated_24877-60111.jpg"
                    }
                    alt="User profile"
                    className="w-10 h-10 rounded-full object-cover border border-[#E9E5DC]"
                  />
                </div>
{/* 
                <button
                  onClick={handleLogout}
                  className="text-sm font-medium text-[#6B7075] hover:text-[#B66A43] transition-colors"
                >
                  Log out
                </button> */}
              </>
            ) : (
              <Link
                to="/login"
                className="bg-[#253746] hover:bg-[#B66A43] text-white px-7 py-3 text-sm font-medium transition-colors duration-300"
              >
                Sign in
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-[#253746]"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenu}
          >
            {mobileMenu ? <X size={23} /> : <Menu size={23} />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenu && (
          <div className="lg:hidden border-t border-[#E9E5DC] py-5 bg-[#F9F8F4]">
            <div className="flex flex-col gap-5">
              {navLinks.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setMobileMenu(false)}
                  className={linkClass}
                >
                  {item.name}
                </NavLink>
              ))}

              {user ? (
                <>
                  <NavLink
                    to={dashboardPath}
                    onClick={() => setMobileMenu(false)}
                    className={linkClass}
                  >
                    Dashboard
                  </NavLink>

                  <div className="border-t border-[#E9E5DC] pt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={
                          user.photoURL ||
                          "https://img.freepik.com/free-vector/businessman-character-avatar-isolated_24877-60111.jpg"
                        }
                        alt="Profile"
                        className="w-9 h-9 rounded-full object-cover"
                      />
                      <span className="text-sm font-medium text-[#253746]">
                        {user.displayName || "Student"}
                      </span>
                    </div>

                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 text-sm text-[#B66A43]"
                    >
                      <LogOut size={16} />
                      Log out
                    </button>
                  </div>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenu(false)}
                  className="bg-[#253746] text-white text-center py-3 text-sm font-medium"
                >
                  Sign in
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default NavBer;
