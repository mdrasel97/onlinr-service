import React from "react";
import { Card, CardContent } from "@/components/ui/card"; // Assuming Card is a styled div
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Globe, // Using Globe to represent the Google icon in the image
} from "lucide-react";

// --- Custom Logo Component (Matches Screenshot) ---
const UniversityLogo = () => (
  <div className="flex flex-col items-start space-y-1">
    {/* Placeholder for the actual logo image (Replace src with actual path) */}
    <div className="w-[120px] h-[70px] flex items-center justify-center -ml-10">
      <img
        src="https://i.ibb.co.com/dsQ7f8Kq/logo-university-of-south-1.png" // Using the previous logo placeholder
        alt="University of South Asia Logo"
        className="w-full h-auto object-contain"
      />
    </div>
    {/* Optional: Add "UNIVERSITY OF SOUTH ASIA" text if needed below the image, based on the logo in the image */}
  </div>
);

// --- Reusable Icon Button for Social Media ---
const SocialIconButton = ({ icon: Icon, href, className = "" }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`w-8 h-8 flex items-center justify-center border border-gray-300 rounded-full text-gray-500 hover:bg-gray-100 transition duration-200 ${className}`}
  >
    <Icon size={16} />
  </a>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="w-full">
      {/* 1. Main Footer Section (White Background, 3 Columns) */}
      <footer className="bg-white dark:bg-gray-800 pt-12 pb-6 px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-8"
        >
          {/* Column 1: Logo */}
          <div className="col-span-1 flex justify-center md:justify-start">
            <UniversityLogo />
          </div>

          {/* Column 2: Contact Info & Social Icons */}
          <div className="col-span-1 text-gray-700 dark:text-gray-300 space-y-3 px-4 md:px-0">
            <h3 className="text-lg font-bold text-[#9a0007] mb-4">
              Contact us
            </h3>

            {/* Phone Numbers */}
            <div className="flex items-start space-x-3">
              <Phone size={18} className="mt-1 text-[#9a0007] flex-shrink-0" />
              <div className="text-sm font-medium leading-relaxed">
                <p>096 140 080 08, +88 017 630 306 36</p>
                <p>+88 016 862 651 25, +88 019 664 598 18</p>
              </div>
            </div>

            {/* Permanent Campus Address */}
            <div className="flex items-start space-x-3 pt-2">
              <MapPin size={18} className="mt-1 text-[#9a0007] flex-shrink-0" />
              <p className="text-sm font-medium leading-relaxed">
                Permanent Campus - Amin Bazar, Savar,
                <br />
                Dhaka -1348, Bangladesh
              </p>
            </div>

            {/* Email Addresses */}
            <div className="flex items-start space-x-3 pt-2">
              <Mail size={18} className="mt-1 text-[#9a0007] flex-shrink-0" />
              <div className="text-sm font-medium leading-relaxed">
                <a
                  href="mailto:admission@southasiauni.ac.bd"
                  className="text-[#9a0007] hover:underline"
                >
                  admission@southasiauni.ac.bd
                </a>
                <br />
                <a
                  href="mailto:admissionroom@gmail.com"
                  className="text-[#9a0007] hover:underline"
                >
                  admissionroom@gmail.com
                </a>
              </div>
            </div>

            {/* Social Icons (White/Gray design matching image) */}
            <div className="flex items-center gap-2 pt-4">
              <SocialIconButton icon={Facebook} href="https://facebook.com" />
              <SocialIconButton icon={Instagram} href="https://instagram.com" />
              <SocialIconButton icon={Linkedin} href="https://linkedin.com" />
              <SocialIconButton icon={Twitter} href="https://twitter.com" />
              <SocialIconButton
                icon={Globe}
                href="https://southasiauni.ac.bd"
              />
            </div>
          </div>

          {/* Column 3: Google Map Embed */}
          <div className="col-span-1 px-4 md:px-0">
            {/* The image shows the Google Map widget UI, including the search bar/reviews. 
            A standard iframe embed (as below) simulates the map, but we'll wrap it
            in a Card to better match the visual container in the screenshot. */}
            <Card className="overflow-hidden border border-gray-300 dark:border-gray-600 rounded-lg h-full">
              <CardContent className="p-0">
                {/* Note: Standard Google Maps embeds can only show the map itself. 
                The screenshot uses a highly customized/API-driven widget. 
                Using a basic iframe for simulation. */}
                <div className="relative h-[300px] w-full">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.968252277864!2d90.3887961!3d23.7486877!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4e10.1!3m3!1m2!1s0x3755b93d162153c3%3A0x6739d42407545934!2sUniversity%20of%20South%20Asia!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="University of South Asia Location"
                  ></iframe>
                  {/* You can optionally overlay a div to simulate the review box look */}
                  <div className="absolute top-2 left-2 right-2 p-3 bg-white border border-gray-300 rounded-lg max-w-[250px] pointer-events-none opacity-90">
                    <h4 className="font-bold text-sm text-gray-800">
                      University of South Asia
                    </h4>
                    <p className="text-xs text-yellow-600">
                      4.5 ⭐⭐⭐⭐{" "}
                      <span className="text-gray-500">158 reviews</span>
                    </p>
                    <a
                      href="#"
                      className="text-[10px] text-blue-600 hover:underline"
                    >
                      View larger map
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </footer>

      {/* 2. Bottom Bar (Black Background) */}
      <div className="bg-gray-800 text-gray-300 py-3 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center flex-wrap">
          {/* Left: Copyright */}
          <p className="order-2 md:order-1 mt-2 md:mt-0 text-center w-full md:w-auto">
            © {currentYear} University of South Asia All Rights Reserved
          </p>
          {/* Right: Career | Alumni Links */}
          <div className="order-1 md:order-2 w-full md:w-auto flex justify-center space-x-4">
            <a href="/career" className="hover:text-white transition">
              Career
            </a>
            <span className="text-gray-500">|</span>
            <a href="/alumni" className="hover:text-white transition">
              Alumni
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
