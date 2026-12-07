import Image from "next/image";
import AboutImage from "@/public/about_hero.webp";
export default function AboutPage() {
  return (
    <div>
      <main className="w-auto p-2 sm:p-4 mt-4 ">
        <div className="sm:flex bg-[#152722] rounded-lg h-110 sm:h-64 md:h-78 lg:h-90">
          <div className="flex flex-col lg:ml-16 ">
            <div className="flex justify-center items-center w-40 md:w-44 lg:w-52 h-8 ml-4 mt-2 md:mt-8 bg-emerald-900 border-0 rounded-xl">
              <p className="text-lg md:text-xl font-semibold lg:text-2xl text-amber-50">
                About BlogVista
              </p>
            </div>
            <p className="text-3xl md:text-4xl lg:text-5xl font-bold pl-4 pt-4 ">
              About <span className="text-lime-400">Us</span>
            </p>
            <p className="text-md md:text-lg lg:text-xl font-bold pl-4 pt-2 ">
              A platform for sharing knowledge and insights through blogs.
            </p>
            <p className="text-sm md:text-lg lg:text-xl font-sans pl-4 pt-4 sm:w-90 md:w-96 lg:w-100 ">
              <span className="font-bold">BlogVista</span> is a modern blogging
              platform where we share valuable insights, tutorials, and personal
              experiences on various topics to help you learn, improve, and stay
              inspired.
            </p>
          </div>
          <div className="flex pt-6 md:pt-8 lg:pt-8 ml-8 sm:ml-auto sm:mr-6 lg:mr-18">
            <Image
              src={AboutImage}
              alt="Blog Vista"
              width={6000}
              height={6000}
              loading="lazy"
              className="w-60 sm:w-64 md:w-76 lg:w-96 h-40 sm:h-48 md:h-58 lg:h-68 rounded-lg"
            />
          </div>
        </div>
        <div className="flex flex-col flex-wrap items-center justify-center   sm:flex-row font-serif mt-10 sm:mt-14 mb-4 gap-12 sm:gap-6 text-[#152722]">
          <div className="flex flex-col bg-amber-50 shadow-md h-44 lg:h-54 pt-4 px-2 rounded-xl w-66 sm:w-74 lg:w-80">
            <p className="font-bold text-lime-700 pb-1 lg:pb-2 text-xl md:text-2xl lg:text-3xl">
              Our Mission
            </p>
            <p className=" sm:text-lg md:text-xl lg:text-2xl">
              Our mission is to provide a platform for people to share their
              knowledge and insights with others.
            </p>
          </div>
          <div className="flex flex-col bg-amber-50 shadow-md h-44 lg:h-54 pt-4 px-2 rounded-xl w-66 sm:w-74 lg:w-80 ">
            <p className="font-bold text-lime-700 pb-1 lg:pb-2 text-xl md:text-2xl lg:text-3xl">
              Our Vision
            </p>
            <p className=" sm:text-lg md:text-xl lg:text-2xl">
              Our vision is to become the leading platform for knowledge sharing
              and community engagement.
            </p>
          </div>
          <div className="flex flex-col bg-amber-50 shadow-md h-44 lg:h-54 pt-4 px-2 rounded-xl w-66 sm:w-74 lg:w-80 ">
            <p className="font-bold text-lime-700 pb-1 lg:pb-2 text-xl md:text-2xl lg:text-3xl">
              Our Values
            </p>
            <p className=" sm:text-lg md:text-xl lg:text-2xl">
              Our values include integrity, innovation, collaboration, and
              continuous learning.
            </p>
          </div>
          <div className="flex flex-col bg-amber-50 shadow-md h-44 lg:h-56 pt-4 px-2 rounded-xl w-66 sm:w-74 lg:w-80 ">
            <p className="font-bold text-lime-700 pb-1 lg:pb-2 text-xl md:text-2xl lg:text-3xl">
              Our Impact
            </p>
            <p className=" sm:text-lg md:text-xl lg:text-2xl">
              We empower a thriving community of learners to share knowledge,
              gain insights, and drive meaningful growth.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
