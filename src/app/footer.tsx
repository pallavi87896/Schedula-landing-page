
import { Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-white border-t border-neutral-200 mt-32">
      <div className="max-w-6xl mx-auto px-6 py-14">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-semibold text-neutral-900 header-font">
              Schedula
            </h3>
            <p className="mt-3 text-sm text-neutral-600 max-w-sm leading-relaxed">
              Smart timetable generation for colleges and institutions.
              Build conflict-free academic schedules in minutes, not days.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-neutral-900 mb-3">
              Product
            </h4>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li>
                <a href="#explore" className="hover:text-neutral-900 transition">
                  Explore
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-neutral-900 transition">
                 Features
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-neutral-900 transition">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#get-started" className="hover:text-neutral-900 transition">
                  Get Started
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-neutral-900 mb-3">
              Company
            </h4>
            <ul className="space-y-3 text-sm text-neutral-600">

              <li>
                <a
                  href="https://www.linkedin.com/company/schedula-app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-neutral-900 transition"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </li>

              <li>
                <a
                  href="https://twitter.com/schedula_app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-neutral-900 transition"
                >
                  <Twitter className="h-4 w-4" />
                  X (Twitter)
                </a>
              </li>

              <li>
                <a
                  href="/about"
                  className="hover:text-neutral-900 transition"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="/contact"
                  className="hover:text-neutral-900 transition"
                >
                  Contact
                </a>
              </li>

            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px w-full bg-neutral-200" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-500">
          <p>© {new Date().getFullYear()} Schedula. All rights reserved.</p>

          <p className="text-neutral-400">
            Built with care for students & institutions
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
