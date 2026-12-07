"use client";
import { BiMessageDetail } from "react-icons/bi";

export default function ContactPage() {

  return (
    <div>
      <main className="w-auto p-2 sm:p-4 mt-4 ">
        <p className="text-lime-800 font-bold text-center text-xl sm:text-2xl md:text-3xl lg:text-4xl ">
          Have questions or feedback? <br />
          We would love to hear from you!
        </p>
        <div>
          <p className=" flex flex-row justify-center items-center mt-10 text-[#152722] font-bold text-xl sm:text-2xl lg:text-3xl">
            <BiMessageDetail className="text-lime-800 text-3xl md:text-3xl " />{" "}
            Send Us a Message
          </p>
          <form>
            <div className="flex flex-col justify-center items-center w-62 sm:w-78 md:w-94 lg:w-110 mx-auto mt-10 border border-gray-600 rounded-lg p-4 sm:p-6 md:p-8 lg:p-10 ">
              <input
                type="text"
                placeholder="Your Name"
                className=" w-50 sm:w-66 md:w-78 lg:w-88 sm:h-10 md:h-12 lg:14 text-gray-500 placeholder:text-gray-400 pl-2 border rounded-md border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <input
                type="email"
                placeholder="Your Email"
                className=" text-gray-500 placeholder:text-gray-400 pl-2 border rounded-md border-gray-600 w-50 sm:w-66 md:w-78 lg:w-88 sm:h-10 md:h-12 lg:h-14 focus:outline-none focus:ring-2 focus:ring-gray-400 mt-4"
              />
              <textarea
                placeholder="Your Message"
                className=" text-gray-500 placeholder:text-gray-400  border rounded-lg border-gray-600 w-50 sm:w-66 md:w-78 lg:w-88 h-18 sm:h-24 md:h-28 lg:h-32 focus:outline-none focus:ring-2 focus:ring-gray-400 p-2 mt-4"></textarea>
              <button
              
                type="submit"
                className="bg-lime-800 text-amber-50 hover:ease-in-out hover:scale-105 text-md sm:text-lg font-bold py-2 px-4 rounded-md mt-4">
                Send
              </button>
            </div>{" "}
          </form>
        </div>
      </main>
    </div>
  );
}
