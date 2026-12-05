import {Link} from "react-router-dom";
import {Mail, Phone, MapPin} from "lucide-react";

const Footer = () => {
  return (
    <footer id="footer" className="bg-maroon-dark text-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="font-serif text-2xl font-bold text-white">
              HarEvent
            </Link>
            <p className="mt-3 text-sm text-gray-300 leading-relaxed max-w-xs">
              Discover trusted venues, caterers, photographers, and planners to make every
              wedding and celebration effortless.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-amber-300">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#categories" className="hover:text-white transition-colors">
                  Browse Categories
                </a>
              </li>
              <li>
                <a href="#top-vendors" className="hover:text-white transition-colors">
                  Top Vendors
                </a>
              </li>
              <li>
                <a href="#vendor-listings" className="hover:text-white transition-colors">
                  All Vendors
                </a>
              </li>
              <li>
                <Link
                  to="/login?role=vendor"
                  className="hover:text-white transition-colors"
                >
                  Vendor Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-amber-300">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-300 shrink-0" />
                <span>support@harevent.in</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-300 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Indore, Madhya Pradesh, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} HarEvent LLP. All rights reserved.</p>
          <p>Built with React, Tailwind CSS, Node.js &amp; MongoDB</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
