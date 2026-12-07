import Link from "next/link";
import {
  FaFacebookF,
  FaYoutube,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { BsVectorPen } from "react-icons/bs";

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white py-8 px-4 sm:px-6 md:px-8 lg:px-12 font-sans">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12 mb-8 text-center sm:text-left">
          <div className="flex flex-col items-center sm:items-start">
            <Link
              href="/"
              className="flex items-center gap-2 text-2xl font-bold text-white">
              <BsVectorPen className="text-lime-400 text-3xl" />
              BlogVista
            </Link>
            <p className="text-gray-400 text-sm mt-2">Lear to Lead</p>
          </div>
          <div className="flex flex-col items-center sm:items-start">
            <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
            <ul className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-2 text-gray-400 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-white transition">
                  Blogs
                </Link>
              </li>
              <li>
                <Link
                  href="/categories"
                  className="hover:text-white transition">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-center sm:items-start sm:col-span-2 lg:col-span-1">
            <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
            <div className="flex gap-3">
              <Link
                href="#"
                aria-label="Facebook"
                className="bg-blue-600 p-2 rounded-full hover:bg-blue-700 hover:scale-110 transition-transform duration-200">
                <FaFacebookF size={16} />
              </Link>
              <Link
                href="#"
                aria-label="YouTube"
                className="bg-red-600 p-2 rounded-full hover:bg-red-700 hover:scale-110 transition-transform duration-200">
                <FaYoutube size={16} />
              </Link>
              <Link
                href="#"
                aria-label="Twitter"
                className="bg-black p-2 rounded-full hover:bg-gray-800 hover:scale-110 transition-transform duration-200">
                <FaTwitter size={16} />
              </Link>
              <Link
                href="#"
                aria-label="LinkedIn"
                className="bg-blue-500 p-2 rounded-full hover:bg-blue-600 hover:scale-110 transition-transform duration-200">
                <FaLinkedinIn size={16} />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 mt-2"></div>

        <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-center text-sm text-gray-500 gap-2 text-center sm:text-left">
          <p>© 2025 BlogVista. All rights reserved.</p>
          
        </div>
      </div>
    </footer>
  );
}
