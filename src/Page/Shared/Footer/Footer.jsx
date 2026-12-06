import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

import { FiArrowUpRight } from "react-icons/fi";
import { Music2 } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#253746] text-[#F9F8F4]">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <img
                src="https://i.ibb.co/0X4M8TP/Mesa-de-trabajo-1-copia-2x.png"
                alt="Music Academy"
                className="w-36 brightness-95 invert"
              />
            </Link>

            <h2 className="text-2xl sm:text-3xl font-serif leading-snug max-w-md">
              Find your rhythm.
              <span className="block text-[#D5A17F]">
                Discover your music.
              </span>
            </h2>

            <p className="text-[#C3CDD3] text-sm leading-7 mt-5 max-w-md">
              Learn from passionate instructors, explore different musical
              instruments and build your musical journey one lesson at a time.
            </p>

            <div className="flex items-center gap-4 mt-7">
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 border border-[#60717C] flex items-center justify-center hover:bg-[#D5A17F] hover:text-[#253746] hover:border-[#D5A17F] transition-all"
              >
               <FaFacebookF size={18} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 border border-[#60717C] flex items-center justify-center hover:bg-[#D5A17F] hover:text-[#253746] hover:border-[#D5A17F] transition-all"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="w-10 h-10 border border-[#60717C] flex items-center justify-center hover:bg-[#D5A17F] hover:text-[#253746] hover:border-[#D5A17F] transition-all"
              >
                <FaYoutube size={18} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-semibold tracking-[0.15em] uppercase mb-7 text-[#D5A17F]">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-[#C3CDD3]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/classes" className="hover:text-white transition-colors">
                  Our Classes
                </Link>
              </li>
              <li>
                <Link to="/instructors" className="hover:text-white transition-colors">
                  Instructors
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Student Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Started */}
          <div>
            <h3 className="text-sm font-semibold tracking-[0.15em] uppercase mb-7 text-[#D5A17F]">
              Get Started
            </h3>

            <p className="text-sm text-[#C3CDD3] leading-7 mb-6">
              Your musical journey can begin with a single lesson.
            </p>

            <Link
              to="/classes"
              className="inline-flex items-center gap-2 text-sm font-medium border-b border-[#D5A17F] pb-2 hover:text-[#D5A17F] transition-colors"
            >
              Explore courses
              <FiArrowUpRight size={16} />
            </Link>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#455763]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-xs text-[#AAB8C1] text-center">
            © {new Date().getFullYear()} Music Academy. All rights reserved.
          </p>

          <p className="text-xs text-[#AAB8C1] flex items-center gap-2">
            Made for the love of music
            <Music2 size={14} className="text-[#D5A17F]" />
          </p>

        </div>
      </div>

    </footer>
  );
};

export default Footer;