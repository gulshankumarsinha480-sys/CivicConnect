import React, { useState } from "react";
import {
  Mail,
  Phone,
  AlertTriangle,
  Building2,
  Flame,
  Shield,
  Droplet,
  Zap,
  TreePine,
  Recycle,
} from "lucide-react";

const Contact = () => {
  const [activeTab, setActiveTab] = useState("form");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold">Contact City Services</h1>
        <p className="text-gray-600 mt-2">
          Get in touch with your local government. Report issues, ask questions,
          or request services. We&apos;re here to help make your community
          better.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <div className="flex rounded-full bg-gray-100 p-1 w-full md:w-auto">
          <button
            onClick={() => setActiveTab("form")}
            className={`w-1/3 md:w-auto px-6 py-2 rounded-full flex items-center justify-center gap-2 ${
              activeTab === "form"
                ? "bg-white shadow text-black"
                : "text-gray-500"
            }`}
          >
            <Mail size={18} /> Contact Form
          </button>
          <button
            onClick={() => setActiveTab("department")}
            className={`w-1/3 md:w-auto px-6 py-2 rounded-full flex items-center justify-center gap-2 ${
              activeTab === "department"
                ? "bg-white shadow text-black"
                : "text-gray-500"
            }`}
          >
            <Building2 size={18} /> Department Info
          </button>
          <button
            onClick={() => setActiveTab("emergency")}
            className={`w-1/3 md:w-auto px-6 py-2 rounded-full flex items-center justify-center gap-2 ${
              activeTab === "emergency"
                ? "bg-white shadow text-black"
                : "text-gray-500"
            }`}
          >
            <AlertTriangle size={18} /> Emergency Contacts
          </button>
        </div>
      </div>

      {/* Contact Form Tab */}
      {activeTab === "form" && (
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="font-semibold text-lg mb-2">Submit a Request</h2>
          <p className="text-sm text-gray-600 mb-4">
            Use this form to report issues, ask questions, or request city
            services. For emergencies, call 911.
          </p>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name *"
              className="border p-2 rounded"
              required
            />
            <input
              type="email"
              placeholder="Email Address *"
              className="border p-2 rounded"
              required
            />
            <input
              type="text"
              placeholder="Phone Number"
              className="border p-2 rounded"
            />
            <select className="border p-2 rounded" required>
              <option>Select a category</option>
              <option>Road Issue</option>
              <option>Water/Sewer</option>
              <option>Electricity</option>
              <option>General Inquiry</option>
            </select>
            <input
              type="text"
              placeholder="Location/Address (if applicable)"
              className="border p-2 rounded col-span-2"
            />
            <input
              type="text"
              placeholder="Subject *"
              className="border p-2 rounded col-span-2"
              required
            />
            <textarea
              placeholder="Message *"
              className="border p-2 rounded col-span-2 h-28"
              required
            />
            <button className="col-span-2 bg-black text-white py-2 rounded hover:bg-gray-800 flex items-center justify-center gap-2">
              <Mail size={16} /> Submit Request
            </button>
          </form>
        </div>
      )}

      {/* Department Info Tab */}
      {activeTab === "department" && (
        <div className="space-y-6">
          <h2 className="font-semibold text-lg mb-2">Department Information</h2>
          <p className="text-sm text-gray-600 mb-4">
            Reach out to the right department for faster assistance.
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold flex items-center gap-2">
                <Building2 size={18} /> Public Works
              </h3>
              <p className="text-sm text-gray-600">Maintenance & infrastructure</p>
              <a href="tel:5551234567" className="text-blue-600 hover:underline">
                (555) 123-4567
              </a>
              <br />
              <a
                href="mailto:publicworks@city.gov"
                className="text-blue-600 hover:underline"
              >
                publicworks@city.gov
              </a>
            </div>
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold flex items-center gap-2">
                <Recycle size={18} /> Sanitation
              </h3>
              <p className="text-sm text-gray-600">Garbage & recycling services</p>
              <a href="tel:5551234568" className="text-blue-600 hover:underline">
                (555) 123-4568
              </a>
              <br />
              <a
                href="mailto:sanitation@city.gov"
                className="text-blue-600 hover:underline"
              >
                sanitation@city.gov
              </a>
            </div>
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold flex items-center gap-2">
                <Droplet size={18} /> Water Department
              </h3>
              <p className="text-sm text-gray-600">Water supply & sewage</p>
              <a href="tel:5551234569" className="text-blue-600 hover:underline">
                (555) 123-4569
              </a>
              <br />
              <a
                href="mailto:water@city.gov"
                className="text-blue-600 hover:underline"
              >
                water@city.gov
              </a>
            </div>
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold flex items-center gap-2">
                <TreePine size={18} /> Parks & Recreation
              </h3>
              <p className="text-sm text-gray-600">Community parks & programs</p>
              <a href="tel:5551234570" className="text-blue-600 hover:underline">
                (555) 123-4570
              </a>
              <br />
              <a
                href="mailto:parks@city.gov"
                className="text-blue-600 hover:underline"
              >
                parks@city.gov
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Emergency Contacts Tab */}
      {activeTab === "emergency" && (
        <div className="space-y-6">
          {/* Alert Box */}
          <div className="bg-red-100 text-red-700 p-4 rounded-md">
            <strong>
              ⚠ For life-threatening emergencies, always call 911 immediately.
            </strong>
            <p className="text-sm">
              Use the numbers below only for non-emergency situations.
            </p>
          </div>

          {/* Emergency & Safety Services */}
          <div>
            <h2 className="font-semibold mb-4">Emergency & Safety Services</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold flex items-center gap-2">
                  <AlertTriangle size={18} /> Emergency Services
                </h3>
                <p className="text-sm text-gray-600">
                  Fire, Police, Medical Emergency
                </p>
                <p className="font-bold mt-1">911</p>
              </div>
              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold flex items-center gap-2">
                  <Shield size={18} /> Police Non-Emergency
                </h3>
                <p className="text-sm text-gray-600">Non-urgent police matters</p>
                <a href="tel:5551234580" className="text-blue-600 hover:underline">
                  (555) 123-4580
                </a>
              </div>
              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold flex items-center gap-2">
                  <Flame size={18} /> Fire Dept Non-Emergency
                </h3>
                <p className="text-sm text-gray-600">Fire safety, inspections</p>
                <a href="tel:5551234581" className="text-blue-600 hover:underline">
                  (555) 123-4581
                </a>
              </div>
              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold flex items-center gap-2">
                  <Droplet size={18} /> Public Works Emergency
                </h3>
                <p className="text-sm text-gray-600">
                  Water main breaks, gas leaks, road hazards
                </p>
                <a href="tel:5551234582" className="text-blue-600 hover:underline">
                  (555) 123-4582
                </a>
              </div>
            </div>
          </div>

          {/* Utility Emergency Contacts */}
          <div>
            <h2 className="font-semibold mb-4">Utility Emergency Contacts</h2>
            <div className="space-y-2">
              <div className="p-4 border rounded-lg flex justify-between">
                <span className="flex items-center gap-2">
                  <Zap size={18} /> Power Outage
                </span>
                <a href="tel:5551234585" className="text-blue-600 hover:underline">
                  (555) 123-4585
                </a>
              </div>
              <div className="p-4 border rounded-lg flex justify-between">
                <span className="flex items-center gap-2">
                  <Droplet size={18} /> Water Emergency
                </span>
                <a href="tel:5551234586" className="text-blue-600 hover:underline">
                  (555) 123-4586
                </a>
              </div>
              <div className="p-4 border rounded-lg flex justify-between">
                <span className="flex items-center gap-2">
                  <Flame size={18} /> Gas Emergency
                </span>
                <a href="tel:5551234587" className="text-blue-600 hover:underline">
                  (555) 123-4587
                </a>
              </div>
            </div>
          </div>

          {/* Emergency Preparedness */}
          <div>
            <h2 className="font-semibold mb-4">Emergency Preparedness</h2>
            <div className="p-4 border rounded-lg space-y-2 text-sm text-gray-600">
              <p>
                <strong>Emergency Alerts:</strong> Sign up at{" "}
                <a
                  href="https://cityname.gov/alerts"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  cityname.gov/alerts
                </a>{" "}
                or text ALERTS to 67283
              </p>
              <p>
                <strong>Evacuation Information:</strong>{" "}
                <a
                  href="https://cityname.gov/emergency-info"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  cityname.gov/emergency-info
                </a>
              </p>
              <p>
                <strong>Weather Updates:</strong> Follow{" "}
                <a
                  href="https://twitter.com/CityNameAlert"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  @CityNameAlert
                </a>{" "}
                on social media for real-time weather updates
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;
