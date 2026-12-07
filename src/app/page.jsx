"use client";
import Image from "next/image";
import HeroImage from "@/public/blogvista_hero.webp";
import { TiArrowRightThick } from "react-icons/ti";
import { MdOutlineStickyNote2 } from "react-icons/md";
import Link from "next/link";
import BlogCard  from "../components/Blog";
import blogs from '../app/data/blogs';


export default function Home() {
  const handleSubmit = (e) => {
    e.preventDefault();


    
  };
  return (
    <div>
      <main className="w-auto p-2 sm:p-4 mt-4 ">
        <div className="sm:flex bg-[#152722] rounded-lg h-96 sm:h-56 md:h-70 lg:h-80">
          <div className="flex flex-col lg:ml-16 ">
            <div className="flex justify-center items-center w-42 md:w-50 lg:w-60 h-7 ml-4 mt-2 md:mt-8 bg-emerald-900 border-0 rounded-xl">
              <p className="text-sm md:text-lg lg:text-xl text-amber-50">
                Welcome to BlogVista
              </p>
            </div>
            <p className="text-3xl md:text-4xl lg:text-5xl font-bold pl-4 pt-4 ">
              Read. Learn. <span className="text-lime-400">Grow.</span>
            </p>
            <p className="text-sm md:text-lg lg:text-xl font-bold pl-4 pt-2 sm:pt-4 ">
              Learn new things, and improve yourself more.
            </p>
            <button className=" flex items-center justify-center text-sm md:text-lg lg:text-xl bg-emerald-600 text-amber-50 rounded-sm w-32 md:w-38 lg:w-40 h-7 md:h-8 lg:h-9 ml-4 mt-6 sm:mt-6 md:mt-8 lg:mt-10 hover:duration-400 hover:bg-emerald-900">
              <Link href="/blogs" className="flex items-center">
                Explore Blogs
                <TiArrowRightThick className=" ml-1" />
              </Link>
            </button>
          </div>
          <div className="flex pt-4 md:pt-6 lg:pt-8 ml-8 sm:ml-auto sm:mr-6 lg:mr-18">
            <Image
              src={HeroImage}
              alt="Blog Vista"
              width={6000}
              height={6000}
              loading="lazy"
              className="w-70 sm:w-64 md:w-92 lg:w-96 h-46 sm:h-48 md:h-58 lg:h-68 rounded-lg"
            />
          </div>
        </div>
        <div className="mt-10 mb-8">
          <p className="flex items-center text-xl md:text-2xl font-bold ml-2 text-[#152722]">
            <MdOutlineStickyNote2 className="text-emerald-700 text-2xl md:text-3xl" />
            Latest Blogs
          </p>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
            {blogs.map((blog) => (
              <BlogCard
                key={blog.id}
                image={blog.image}
                category={blog.category}
                title={blog.title}
                description={blog.description}
                date={blog.date}
              />
            ))}
          </div>
        </div>
        <section className="px-4 py-5">
          <div className="max-w-7xl mx-auto bg-emerald-100/60 rounded-xl px-5 md:px-10 py-5">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div>
                  <h2 className="text-lg md:text-xl font-bold text-gray-900">
                    Subscribe to Our Newsletter
                  </h2>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="w-full md:w-auto flex flex-col sm:flex-row gap-2 placeholder:text-gray-600">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  required
                  className="w-full md:w-64 lg:w-72 px-4 py-3 rounded-lg bg-white placeholder:text-gray-500 text-black text-sm outline-none border border-gray-200 focus:border-lime-600 transition"
                />
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-semibold px-6 py-3 rounded-lg transition duration-300">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
