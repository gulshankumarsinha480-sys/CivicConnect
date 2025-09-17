import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Upload, MapPin } from "lucide-react";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix Leaflet marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Categories & their sample issue types
const categoryOptions = {
  "Road & Infrastructure": ["Potholes", "Broken sidewalks", "Traffic signals"],
  "Traffic & Parking": ["Illegal parking", "Traffic violations", "Signage issues"],
  "Parks & Environment": ["Damaged trees", "Park maintenance", "Pollution"],
  "Street Lighting": ["Broken lights", "Dark areas", "Electrical issues"],
  "Waste Management": ["Overflowing bins", "Illegal dumping", "Recycling"],
  "Public Buildings": ["Facility maintenance", "Accessibility issues"],
  "Safety Concerns": ["Hazardous conditions", "Security issues"],
  Utilities: ["Water leaks", "Power outages", "Gas issues"],
};

const priorities = ["Low", "Medium", "High", "Critical"];

/* --- NEW: Reverse geocoding helper (OSM Nominatim) --- */
const fetchAddressFromCoords = async (lat, lng) => {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
    );
    const data = await res.json();
    return data.display_name || `Lat: ${lat}, Lng: ${lng}`;
  } catch (e) {
    console.error("Reverse geocoding failed:", e);
    return `Lat: ${lat}, Lng: ${lng}`;
  }
};

// Location picker component (unchanged API)
const LocationPicker = ({ setCoordinates }) => {
  useMapEvents({
    click(e) {
      setCoordinates([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
};

/* --- NEW: Recenter map when coordinates change --- */
const RecenterOnChange = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center);
  }, [center, map]);
  return null;
};

const IssueForm = () => {
  const location = useLocation();
  const [formData, setFormData] = useState({
    category: "",
    issueType: "",
    title: "",
    description: "",
    priority: "",
    address: "",
    anonymous: false,
    name: "",
    email: "",
    phone: "",
    photos: [],
    coordinates: null,
  });

  // Pre-fill category from URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryFromUrl = params.get("category");
    if (categoryFromUrl) {
      const formatted = categoryFromUrl.replace("-", " ").toLowerCase();
      const match = Object.keys(categoryOptions).find((c) =>
        c.toLowerCase().includes(formatted)
      );
      if (match) {
        setFormData((prev) => ({ ...prev, category: match }));
      }
    }
  }, [location]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData({ ...formData, photos: files.slice(0, 5) });
  };

  /* --- CHANGED: Use high-accuracy geolocation + reverse geocode --- */
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const coords = [pos.coords.latitude, pos.coords.longitude];
        const addr = await fetchAddressFromCoords(coords[0], coords[1]);
        setFormData((prev) => ({
          ...prev,
          coordinates: coords,
          address: addr,
        }));
      },
      (err) => {
        console.error("Geolocation error:", err);
        alert("Couldn't detect precise location. Please click the map to set it.");
      },
      {
        enableHighAccuracy: true, // request GPS/Wi-Fi scanning when available
        timeout: 15000,
        maximumAge: 0,           // don't use cached position
      }
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Issue:", formData);
    alert("Issue report submitted successfully!");
  };

  return (
    <div className="container mx-auto px-6 py-10">
      <a href="/" className="text-sm text-gray-500 hover:underline">
        ← Back to Home
      </a>

      <h1 className="text-3xl font-bold mt-4 mb-2">Report an Issue</h1>
      <p className="text-gray-600 mb-8">
        Help improve your community by reporting issues that need attention
      </p>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Issue Details */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-semibold mb-4">Issue Details</h2>

            {/* Category */}
            <label className="block mb-2 text-sm font-medium">Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 mb-4"
              required
            >
              <option value="">Select issue category</option>
              {Object.keys(categoryOptions).map((cat, i) => (
                <option key={i} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {/* Issue Type */}
            {formData.category && (
              <>
                <label className="block mb-2 text-sm font-medium">
                  Issue Type
                </label>
                <select
                  name="issueType"
                  value={formData.issueType}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-2 mb-4"
                >
                  <option value="">Select issue type</option>
                  {categoryOptions[formData.category].map((type, i) => (
                    <option key={i} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </>
            )}

            {/* Title */}
            <label className="block mb-2 text-sm font-medium">Issue Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Brief description of the issue"
              className="w-full border rounded-lg p-2 mb-4"
              required
            />

            {/* Description */}
            <label className="block mb-2 text-sm font-medium">
              Detailed Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Provide a detailed description of the issue..."
              className="w-full border rounded-lg p-2 mb-4"
              rows="4"
              required
            />

            {/* Priority */}
            <label className="block mb-2 text-sm font-medium">Priority Level</label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
            >
              <option value="">Select priority level</option>
              {priorities.map((p, i) => (
                <option key={i} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-semibold mb-4">Location</h2>
            <button
              type="button"
              onClick={handleUseCurrentLocation}
              className="flex items-center gap-2 text-sm bg-indigo-100 px-4 py-2 rounded-lg mb-4"
            >
              <MapPin size={16} /> Use Current Location
            </button>

            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter the address or location"
              className="w-full border rounded-lg p-2 mb-4"
              required
            />

            {/* Map */}
            <div className="h-64 rounded-lg overflow-hidden">
              <MapContainer
                center={formData.coordinates || [27.7, 85.3]} // default Kathmandu
                zoom={13}
                style={{ height: "100%", width: "100%" }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution="&copy; OpenStreetMap contributors"
                />
                {formData.coordinates && (
                  <Marker position={formData.coordinates}></Marker>
                )}

                {/* NEW: Recenter when coords change */}
                <RecenterOnChange center={formData.coordinates} />

                {/* Map click -> set coords + reverse geocode */}
                <LocationPicker
                  setCoordinates={async (coords) => {
                    const addr = await fetchAddressFromCoords(coords[0], coords[1]);
                    setFormData((prev) => ({
                      ...prev,
                      coordinates: coords,
                      address: addr,
                    }));
                  }}
                />
              </MapContainer>
            </div>
          </div>

          {/* Photos */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-semibold mb-4">Photos</h2>
            <label
              htmlFor="photos"
              className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-gray-500 cursor-pointer"
            >
              <Upload className="w-6 h-6 mb-2" />
              <p>Click to upload photos</p>
              <p className="text-xs">(max 5 photos, 5MB each)</p>
              <input
                id="photos"
                type="file"
                multiple
                accept="image/*"
                onChange={e => {
                  const files = Array.from(e.target.files);
                  setFormData(prev => ({ ...prev, photos: files.slice(0, 5) }));
                }}
                className="hidden"
              />
            </label>

            {formData.photos.length > 0 && (
              <div className="mt-4 flex gap-2 flex-wrap">
                {formData.photos.map((file, idx) => (
                  <img
                    key={idx}
                    src={URL.createObjectURL(file)}
                    alt="Preview"
                    className="w-20 h-20 object-cover rounded-lg border"
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-semibold mb-4">Contact Information</h2>
            <label className="flex items-center gap-2 mb-4 text-sm">
              <input
                type="checkbox"
                name="anonymous"
                checked={formData.anonymous}
                onChange={handleChange}
              />
              Submit anonymously
            </label>

            {!formData.anonymous && (
              <>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name *"
                  className="w-full border rounded-lg p-2 mb-3"
                  required
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address *"
                  className="w-full border rounded-lg p-2 mb-3"
                  required
                />
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="w-full border rounded-lg p-2"
                />
              </>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg shadow hover:bg-indigo-700 transition"
          >
            Submit Issue Report
          </button>

          <p className="text-xs text-gray-500">
            You’ll receive a confirmation email with your report ID. Most issues
            are reviewed within 24-48 hours.
          </p>
        </div>
      </form>
    </div>
  );
};

export default IssueForm;
