import React, { useState } from "react";

import { Link } from "react-router-dom";


export default function NavbarHero() {

  
  
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const handleOpenNav = () => setIsMobileNavOpen(true);
  const handleCloseNav = () => setIsMobileNavOpen(false);

  const users = [
    { name: "Home", value: "/" },
    { name: "Cards", value: "/cards" },
    { name: "About", value: "/about" },
    { name: "createpost", value: "/create" },
  ];

  return (
    <div className="h-screen w-full overflow-y-scroll bg-black dark:bg-gray-200">
      <nav className="w-full sm:w-10/12 lg:w-8/12 mx-auto relative z-10 flex items-center justify-between dark:bg-white bg-black/80 md:mt-10 py-4 text-white dark:text-black border-b border-green-600/20 dark:border-green-600/20 shadow-lg shadow-green-400/20">
        <div className="flex-shrink-0 px-4">
          <Link to="#" className="text-xl font-bold text-gray-700">
            {["P", "O", "R", "T", "F", "O","L","I","O"].map((char, i) => (
              <span
                key={i}
                className={`px-1 bg-green-400 rounded-full animate-[ping_${
                  1.9 + i * 0.1
                }s_linear_infinite]`}
              >
                {char}
              </span>
            ))}
          </Link>
        </div>

        <ul className="hidden text-lg md:flex w-1/2 items-center justify-between gap-4 py-2 cursor-pointer md:px-10 border-r-2 border-l-2 border-gray-800 dark:border-gray-300">
          {users.map((user) => (
            <li
              key={user.value}
              className={`rounded-b ${
                user.value === 0
                  ? "border-b-[3px] border-green-600"
                  : "hover:border-b-[3px] hover:border-green-600"
              }`}
            >
              <Link to={user.value}>{user.name}</Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex justify-start gap-[40px] w-[400px] pl-[120px] pr-[50px] py-1 ">
          <Link
            to="/signup"
            className="relative text-gray-200 dark:text-black px-6 py-2 rounded-md overflow-hidden group"
          >
            <span className="absolute inset-0 bg-green-600 transform -translate-x-full group-hover:translate-x-0 transition duration-300"></span>
            <span className="relative z-10 font-bold group-hover:text-gray-800">
                register
            </span>
          </Link>
          
        </div>

        <button
          className="block md:hidden text-3xl pr-4"
          onClick={handleOpenNav}
        >
          <i className="uil uil-bars"></i>
        </button>
        <button
          className={`${
            isMobileNavOpen ? "block" : "hidden"
          } md:hidden text-3xl pr-4`}
          onClick={handleCloseNav}
        >
          <i className="uil uil-multiply"></i>
        </button>

        <ul
          className={`md:hidden sm:w-full w-[98%] mx-auto absolute top-[4rem] left-0 right-0 flex-col items-center gap-4 bg-black dark:bg-white rounded-b cursor-pointer shadow shadow-green-600 ${
            isMobileNavOpen ? "flex" : "hidden"
          }`}
        >
          {users.map((user) => (
            <li
              key={user.value}
              className={`rounded-b ${
                user.value === 0&&
                  "hover:border-b-[3px] hover:border-green-600"
              }`}
            >
              <Link to={user.value}>{user.name}</Link>
            </li>
          ))}
          <li className="p-2 rounded hover:shadow hover:shadow-green-600">
            <Link
              to="mailto:samuelabera87@gmail.com"
              className="bg-green-600 text-white px-6 py-2 rounded-md relative overflow-hidden group"
            >
              <span className="absolute top-0 left-0 w-full h-full bg-white opacity-20 transform -skew-x-12 -translate-x-full group-hover:translate-x-0 transition duration-500"></span>
              <span className="relative z-10 font-bold text-gray-800">
                Hire Me
              </span>
            </Link>
          </li>
        </ul>
      </nav>

      <div className="w-[100%]  md:w-[90%]  mx-auto flex gap-6 items-center text-white dark:text-black justify-between pb-20 mt-12 md:mt-10">
        {/* Left */}
        <div className="w-full flex flex-col gap-6 py-10 md:">
          <h1 className="xl:text-7xl lg:text-6xl md:text-5xl text-4xl font-semibold">
            Hi there, I am
          </h1>
          <h1 className="xl:text-7xl lg:text-6xl md:text-5xl text-4xl font-semibold text-green-600">
            Neel Patil !
          </h1>
          <p className="sm:text-lg text-md">
            Experienced full-stack developer with 5+ years of expertise in
            Laravel, NestJS and Nuxt.js experience.
          </p>

          <div className="flex gap-2">
            <Link
              to="mailto:samuelabera87@gmail.com"
              className="bg-green-600 text-white px-6 py-2 rounded-md relative overflow-hidden group"
            >
              <span className="absolute top-0 left-0 w-full h-full bg-white opacity-20 transform -skew-x-12 -translate-x-full group-hover:translate-x-0 transition duration-500"></span>
              <span className="relative z-10 font-bold text-gray-800">
                Hire Me
              </span>
            </Link>

            <button className="relative text-gray-200 dark:text-black px-6 py-2 rounded-md overflow-hidden group">
              <span className="absolute inset-0 bg-green-600 transform -translate-x-full group-hover:translate-x-0 transition duration-300"></span>
              <span className="relative z-10 font-bold group-hover:text-gray-800">
                Latest Projects
              </span>
            </button>
          </div>

          <div className="flex items-center sm:gap-10 gap-6">
            <div className="flex flex-col gap-1">
              <h4 className="text-xl sm:text-3xl font-bold">
                5 <sup className="font-bold -ml-1">+</sup>
              </h4>
              <p className="text-sm sm:text-base text-gray-300 dark:text-gray-800">
                Years Experience
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <h4 className="text-xl sm:text-3xl font-bold">77+</h4>
              <p className="text-sm sm:text-base text-gray-300 dark:text-gray-800">
                Projects Completed
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <h4 className="text-xl sm:text-3xl font-bold">98%</h4>
              <p className="text-sm sm:text-base text-gray-300 dark:text-gray-800">
                Faster Project Delivery
              </p>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="xl:w-1/2 w-full  flex items-center justify-center  lg:block pt-[30px]">
          <div className="border border-none dark:border-gray-300 rounded-lg p-2 dark:bg-white  shadow-green-400 shadow-2xl/80">
            <img
              className="h-[70%] bg-center bg-cover"
              src="https://plus.unsplash.com/premium_photo-1661826133708-674a8615a749?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Portfolio"
            />
            {/* Your badge divs here (omitted for brevity) */}
          </div>
        </div>
      </div>
    </div>
  );
}
