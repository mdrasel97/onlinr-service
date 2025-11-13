import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaDirections,
  FaGlobeAsia,
} from "react-icons/fa";
import { MdOutlineLocationOn } from "react-icons/md";

// --- CONFIGURATION - (Data pulled from Footer component) ---

const INSTITUTE_ADDRESS =
  "Holding-24, Road-02, Block-03, Sinibasondi-1600, Araihazar, Narayanganj";
const INSTITUTE_POSITION = [23.75, 90.69]; // Araihazar, Narayanganj
const BANGLADESH_CENTER_POSITION = [23.685, 90.3563];
const INITIAL_MAP_CENTER = [23.7, 90.5];
const INITIAL_MAP_ZOOM = 6;
const INSTITUTE_NAME = "Bangladesh Youth Technical Institute";
const contactInfo = {
  address: INSTITUTE_ADDRESS,
  phone: "+880 1866-764908",
  email: "bteibd@gmail.com",
  website: "www.bteibd.com",
};

// --- CUSTOM STYLING & UTILITIES ---

// Map Recenter Hook
const ChangeView = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
};

// Custom HTML Marker for the INSTITUTE (Pink Pulsing) - Updated to use Pink-500
const AmberPulsingIcon = L.divIcon({
  html: `
    <div class="relative flex items-center justify-center">
        <div class="absolute animate-ping inline-flex h-full w-full rounded-full bg-pink-500 opacity-75"></div>
        <div class="relative inline-flex h-4 w-4 rounded-full bg-pink-500 shadow-xl"></div>
    </div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 20],
  className: "leaflet-custom-marker-container",
});

// Custom HTML Marker for BANGLADESH (Indigo Static Pin) - Updated to use Indigo-400
const CyanCountryIcon = L.divIcon({
  html: `
    <div class="relative flex items-center justify-center">
        <div class="text-3xl text-indigo-400 drop-shadow-md">
            <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M256 0C161.87 0 85.33 76.54 85.33 170.67c0 89.28 124.93 234.46 157.07 272.93a21.36 21.36 0 0027.2 0c32.14-38.47 157.07-183.65 157.07-272.93C426.67 76.54 350.13 0 256 0zm0 256a85.33 85.33 0 1185.33-85.33A85.33 85.33 0 01256 256z"></path></svg>
        </div>
    </div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 30],
  className: "leaflet-custom-country-marker",
});

// --- MAIN COMPONENT - APPLYING DARK THEME ---
const InstituteMap = () => {
  // Base URL for Google Maps navigation link
  const mapUrl = `https://www.google.com/maps/dir/?api=1&destination=${INSTITUTE_POSITION[0]},${INSTITUTE_POSITION[1]}`;

  return (
    // SECTION BG: bg-gray-950 (or use your gradient on a parent element)
    <section className="max-w-7xl mx-auto px-4 py-16 bg-white ">
      <div className="text-center mb-10">
        {/* HEADING: text-gray-100, Accent: text-indigo-400 */}
        <h2 className="text-4xl font-extrabold text-gray-900 mb-2">
          Institute <span className="text-indigo-400">Location</span> & Context
        </h2>
        {/* SUB-TEXT: text-gray-300 */}
        <p className="text-lg text-gray-800 max-w-2xl mx-auto">
          Find the **{INSTITUTE_NAME}** main campus and its placement within
          Bangladesh.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* --- 1. Map Information Card (Left/Top) --- */}
        {/* CARD BG: bg-gray-800 bg-opacity-80 backdrop-blur-sm */}
        {/* ACCENT BORDER: border-indigo-500 */}
        <div className="lg:col-span-1 bg-red-700 bg-opacity-80 backdrop-blur-sm p-6 rounded-xl shadow-2xl border-t-8 border-red-500 h-full">
          
          {/* Header Block: Border-gray-700 */}
          <div className="border-b-2 border-gray-700 pb-3 mb-4">
            {/* ICON: text-indigo-400, Title: text-gray-100 */}
            <h3 className="text-2xl font-bold text-gray-100 flex items-center">
              <MdOutlineLocationOn className="mr-3 text-indigo-400 text-3xl" />
              {INSTITUTE_NAME}
            </h3>
          </div>

          <dl className="space-y-4 text-gray-300">
            {/* Address */}
            <div className="flex items-start">
              {/* ICON: text-gray-400 */}
              <FaMapMarkerAlt className="mt-1 mr-3 text-gray-400 flex-shrink-0" />
              <div>
                {/* DT: text-gray-200, DD: text-gray-400 */}
                <dt className="font-semibold text-gray-200">Head Office:</dt>
                <dd className="text-gray-200">{contactInfo.address}</dd>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start">
              {/* ICON: text-gray-400 */}
              <FaPhoneAlt className="mt-1 mr-3 text-gray-400 flex-shrink-0" />
              <div>
                <dt className="font-semibold text-gray-200">Mobile:</dt>
                <dd className="text-gray-100">{contactInfo.phone}</dd>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start">
              {/* ICON: text-gray-400 */}
              <FaEnvelope className="mt-1 mr-3 text-gray-400 flex-shrink-0" />
              <div>
                <dt className="font-semibold text-gray-200">Email:</dt>
                <dd className="text-gray-100">{contactInfo.email}</dd>
              </div>
            </div>
          </dl>

          {/* Action Button: bg-indigo-600, hover:bg-indigo-700, focus:ring-indigo-500 */}
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full mt-8 flex items-center justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg shadow-lg text-white 
                       bg-gray-500 hover:bg-indigo-700 transition-colors duration-300 focus:ring-4 focus:ring-indigo-500"
          >
            <FaDirections className="mr-2" />
            Launch Navigation
          </a>
        </div>

        {/* --- 2. Leaflet Map Container (Right/Bottom) --- */}
        {/* Border: border-gray-700 */}
        <div className="lg:col-span-2 rounded-xl shadow-2xl overflow-hidden border border-gray-700">
          <MapContainer
            center={INITIAL_MAP_CENTER}
            zoom={INITIAL_MAP_ZOOM}
            scrollWheelZoom={false}
            className="z-0"
            style={{ height: "500px", width: "100%", minHeight: "300px" }}
          >
            <ChangeView center={INITIAL_MAP_CENTER} zoom={INITIAL_MAP_ZOOM} />

            {/* Note: The standard OpenStreetMap tile layer is used for simplicity. 
                       You might consider a dark mode tile provider for a fully themed map. */}
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              maxZoom={19}
            />

            {/* Marker for BANGLADESH (Indigo Static Pin) */}
            <Marker
              position={BANGLADESH_CENTER_POSITION}
              icon={CyanCountryIcon} // Now an Indigo pin
            >
              <Popup>
                <div className="p-2 font-sans text-gray-900">
                  {/* Title: text-indigo-600 */}
                  <h4 className="text-lg font-bold text-indigo-600">
                    Bangladesh
                  </h4>
                  <p className="text-sm text-gray-700">
                    The home of {INSTITUTE_NAME}
                  </p>
                </div>
              </Popup>
            </Marker>

            {/* Marker for INSTITUTE (Pink Pulsing) */}
            <Marker position={INSTITUTE_POSITION} icon={AmberPulsingIcon}>
              <Popup>
                <div className="p-2 font-sans text-gray-900">
                  {/* Title: text-gray-500 */}
                  <h4 className="text-lg font-bold text-gray-500">
                    {INSTITUTE_NAME}
                  </h4>
                  <p className="text-sm text-gray-700">{contactInfo.address}</p>
                  {/* Button: bg-indigo-600 */}
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-white font-semibold py-1 px-3 rounded text-xs transition-colors duration-200 
                               bg-indigo-600 hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none mt-2"
                  >
                    Get Directions
                  </a>
                </div>
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </section>
  );
};

export default InstituteMap;