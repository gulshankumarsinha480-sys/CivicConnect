import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-10">
      <div className="container mx-auto px-6 lg:px-20 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">CivicConnect</h2>
          <p className="text-gray-400">
            Empowering citizens to improve their communities by reporting and tracking issues effectively.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/report" className="hover:underline">Report Issue</a></li>
            <li><a href="/my-reports" className="hover:underline">My Reports</a></li>
            <li><a href="/map" className="hover:underline">Map</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-semibold mb-4">Support</h3>
          <ul className="space-y-2">
            <li><a href="/about" className="hover:underline">About Us</a></li>
            <li><a href="/faq" className="hover:underline">FAQs</a></li>
            <li><a href="/privacy" className="hover:underline">Privacy Policy</a></li>
            <li><a href="/terms" className="hover:underline">Terms of Service</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-2">
              <Mail size={18} /> support@civicconnect.com
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} /> +1 234 567 890
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={18} /> New York, USA
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center text-gray-500 mt-10 text-sm">
        &copy; {new Date().getFullYear()} CivicConnect. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
