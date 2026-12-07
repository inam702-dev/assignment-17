"use client";
import Link from "next/link";
import { BsVectorPen } from "react-icons/bs";
import { RxHamburgerMenu } from "react-icons/rx";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className=" md:p-8 h-16 md:h-20 bg-[#152722] border-b border-b-gray-600">
      <div className="flex items-center justify-between h-full p-4 sm:pl-10 md:pl-0">
        <div>
          <Link className="flex items-center" href="/">
            <BsVectorPen className="text-lime-400 text-xl md:text-2xl mr-1" />
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold ">
              Blog<span className="text-lime-400">Vista</span>
            </p>
          </Link>
        </div>
        <div className="flex items-center md:space-x-8 lg:space-x-14">
          {/* Desktop Menu */}
          <div className="space-x-4 lg:space-x-6 hidden md:flex text-xl lg:text-2xl">
            <Link className={`hover:text-lime-600 ${pathname === "/" ? "text-lime-400" : ""}`} href="/">
              <p>Home</p>
            </Link>
            <Link className={`hover:text-lime-600 ${pathname === "/about" ? "text-lime-400" : ""}`} href="/about">
              <p>About</p>
            </Link>
            <Link className={`hover:text-lime-600 ${pathname === "/blogs" ? "text-lime-400" : ""}`} href="/blogs">
              <p>Blogs</p>
            </Link>
            <Link className={`hover:text-lime-600 ${pathname === "/categories" ? "text-lime-400" : ""}`} href="/categories">
              <p>Categories</p>
            </Link>
            <Link className={`hover:text-lime-600 ${pathname === "/contact" ? "text-lime-400" : ""}`} href="/contact">
              <p>Contact</p>
            </Link>
          </div>

          <div>
            <input
              type="text"
              placeholder="Search..." 
              className="h-8 w-28 sm:w-36 md:w-32 lg:w-48 bg-gray-800 text-gray-300 placeholder:text-gray-400 placeholder:pl-2 border rounded-lg border-gray-600 focus:outline-none focus:ring-2 focus:ring-lime-400"
            />
          </div>
          <button className="md:hidden ml-4 sm:ml-6 sm:mr-3" >
            <RxHamburgerMenu
              className="text-2xl sm:text-3xl"
              onClick={() => setIsOpen(!isOpen)}
            />
          </button>
        </div>
      </div>
      {/* Mobile Menu*/}

      <div
        className={`${isOpen ? "block" : "hidden"} relative gap-1 pb-2 text-lg sm:text-xl md:hidden flex flex-col items-end bg-[#152722] pr-2 sm:pr-4 ml-40 sm:ml-90 `}>
        <Link href="/">
          <p>Home</p>
        </Link>
        <Link href="/about">
          <p>About</p>
        </Link>
        <Link href="/blogs">
          <p>Blogs</p>
        </Link>
        <Link href="/categories">
          <p>Categories</p>
        </Link>
        <Link href="/contact">
          <p>Contact</p>
        </Link>
      </div>
    </nav>
  );
}
