import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaAddressCard } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { IoMail } from "react-icons/io5";


function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-10">
      <div className="max-w-screen-xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* About */}
        <div>
          <h2 className="text-2xl font-bold mb-4 text-white">MediCare Hospital</h2>
          <p className="text-gray-400">
            Providing compassionate care and world-class healthcare services
            with expert doctors and modern facilities.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-sky-400">Home</a></li>
            <li><a href="/doctors" className="hover:text-sky-400">Doctors</a></li>
            {/* <li><a href="/services" className="hover:text-sky-400">Services</a></li> */}
            <li><a href="/appointments" className="hover:text-sky-400">Appointments</a></li>
            {/* <li><a href="/contact" className="hover:text-sky-400">Contact</a></li> */}
          </ul>
        </div>

        {/* Contact */}
        <div>
          
          <h3 className="text-lg font-semibold mb-4 text-white">Contact Us</h3>
<div className="space-y-3">
  <div className="flex items-center gap-2">
    <FaAddressCard className="text-sky-400" />
    <span>123 Health Street, Bangalore, India</span>
  </div>
  <div className="flex items-center gap-2">
    <IoCall className="text-sky-400" />
    <span>+91 8888888888</span>
  </div>
  <div className="flex items-center gap-2">
    <IoMail className="text-sky-400" />
    <span>support@medicare.com</span>
  </div>
</div>

        </div>

        {/* Socials */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="p-2 rounded-full bg-gray-700 hover:bg-sky-500 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="p-2 rounded-full bg-gray-700 hover:bg-sky-500 transition">
              <FaTwitter />
            </a>
            <a href="#" className="p-2 rounded-full bg-gray-700 hover:bg-sky-500 transition">
              <FaInstagram />
            </a>
            <a href="#" className="p-2 rounded-full bg-gray-700 hover:bg-sky-500 transition">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-gray-800 py-4 text-center text-gray-400">
        © {new Date().getFullYear()} MediCare Hospital. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
