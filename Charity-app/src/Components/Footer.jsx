import React from "react";
import {HeartHandshake,Mail,Phone,MapPin,} from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { BsInstagram, BsTwitter } from "react-icons/bs";

function Footer() {
  return (
    <footer className="relative bg-black border-t border-green-500/10 overflow-hidden">
      
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-green-500/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[250px] h-[250px] bg-green-400/10 blur-[120px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-green-500/20 p-3 rounded-2xl border border-green-500/20">
                <HeartHandshake
                  className="text-green-400"
                  size={26}
                />
              </div>

              <h2 className="text-2xl font-bold text-white">
                Help-
                <span className="text-green-400">
                  In-Hands
                </span>
              </h2>
            </div>

            <p className="text-gray-400 leading-relaxed">
              Helping people through kindness, donations,
              and community support. Together we can make
              a difference.
            </p>

            {/* Social Media */}
            <div className="flex gap-4 mt-6">
              
              <button className="w-11 h-11 rounded-full bg-white/5 border border-green-500/10 flex items-center justify-center text-gray-300 hover:bg-green-500 hover:text-white transition duration-300">
                <FaFacebook size={18} />
              </button>

              <button className="w-11 h-11 rounded-full bg-white/5 border border-green-500/10 flex items-center justify-center text-gray-300 hover:bg-green-500 hover:text-white transition duration-300">
                <BsInstagram size={18} />
              </button>

              <button className="w-11 h-11 rounded-full bg-white/5 border border-green-500/10 flex items-center justify-center text-gray-300 hover:bg-green-500 hover:text-white transition duration-300">
                <BsTwitter size={18} />
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">
              <li>
                <a
                  href="/"
                  className="text-gray-400 hover:text-green-400 transition"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="/donations"
                  className="text-gray-400 hover:text-green-400 transition"
                >
                  Donations
                </a>
              </li>

              <li>
                <a
                  href="/about"
                  className="text-gray-400 hover:text-green-400 transition"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="/contact"
                  className="text-gray-400 hover:text-green-400 transition"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-6">
              Support
            </h3>

            <ul className="space-y-4">
              <li>
                <a
                  href="/faq"
                  className="text-gray-400 hover:text-green-400 transition"
                >
                  FAQ
                </a>
              </li>

              <li>
                <a
                  href="/privacy"
                  className="text-gray-400 hover:text-green-400 transition"
                >
                  Privacy Policy
                </a>
              </li>

              <li>
                <a
                  href="/terms"
                  className="text-gray-400 hover:text-green-400 transition"
                >
                  Terms & Conditions
                </a>
              </li>

              <li>
                <a
                  href="/help"
                  className="text-gray-400 hover:text-green-400 transition"
                >
                  Help Center
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-6">
              Contact Us
            </h3>

            <div className="space-y-5">
              
              <div className="flex items-start gap-4">
                <div className="bg-green-500/20 p-3 rounded-xl">
                  <Mail
                    className="text-green-400"
                    size={18}
                  />
                </div>

                <p className="text-gray-400">
                  support@helpinhands.com
                </p>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-500/20 p-3 rounded-xl">
                  <Phone
                    className="text-green-400"
                    size={18}
                  />
                </div>

                <p className="text-gray-400">
                  +91 98765 43210
                </p>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-500/20 p-3 rounded-xl">
                  <MapPin
                    className="text-green-400"
                    size={18}
                  />
                </div>

                <p className="text-gray-400">
                  Kerala, India
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-green-500/10 mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <p className="text-gray-500 text-sm text-center md:text-left">
            © 2026 Help-In-Hands. All rights reserved.
          </p>

          <p className="text-gray-500 text-sm">
            Made with 💚 for humanity
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;