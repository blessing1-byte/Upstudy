import { Facebook, Instagram, Twitter, YoutubeIcon } from "lucide-react";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-20 px-6 py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo + intro */}
        <div>
          <h3 className="text-2xl font-bold text-[#00c4ff]">E-Learning</h3>
          <p className="mt-3 text-gray-300">
            Your digital learning partner. Learn anytime, anywhere.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-[#00c4ff] mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="/courses" className="hover:text-[#00c4ff]">
                Courses
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-[#00c4ff]">
                About Us
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-[#00c4ff]">
                Contact
              </a>
            </li>
            <li>
              <a href="/login" className="hover:text-[#00c4ff]">
                Login
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-lg font-semibold text-[#00c4ff] mb-3">Support</h4>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="#" className="hover:text-[#00c4ff]">
                FAQs
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#00c4ff]">
                Help Center
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#00c4ff]">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#00c4ff]">
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h4 className="text-lg font-semibold text-[#00c4ff] mb-3">
            Follow Us
          </h4>
          <div className="flex space-x-4 text-gray-300">
            <a href="#" className="hover:text-[#00c4ff]">
              <Facebook />
            </a>
            <a href="#" className="hover:text-[#00c4ff]">
              <Instagram />
            </a>
            <a href="#" className="hover:text-[#00c4ff]">
              <Twitter />
            </a>
            <a href="#" className="hover:text-[#00c4ff]">
              <YoutubeIcon />
            </a>
          </div>
        </div>
      </div>

      <p className="text-center text-gray-400 mt-10 text-sm">
        © 2025 E-Learning. All Rights Reserved.
      </p>
    </footer>
  );
}
