import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="bg-black text-white min-h-screen flex justify-center items-center px-6 md:px-20"
    >
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl w-full">
        {/* Left Content */}
        <div>
          <h2 className="text-5xl font-bold mb-6">
            About <span className="text-green-400">Me</span>
          </h2>

          <p className="text-gray-300 mb-4 leading-relaxed text-lg">
            I’m <span className="font-semibold">Neel Patil</span>, a passionate{" "}
            <span className="text-green-400">Full-Stack Developer</span> with{" "}
            <span className="text-green-400">5+ years</span> of experience in
            building scalable and user-friendly web applications.
          </p>

          <p className="text-gray-300 mb-6 leading-relaxed text-lg">
            My expertise lies in{" "}
            <span className="text-green-400">Laravel, NestJS, and Nuxt.js</span>
            . I enjoy creating seamless digital experiences that solve
            real-world problems. When I’m not coding, I explore new
            technologies, contribute to open-source, and improve my
            problem-solving skills.
          </p>

          <a
            href="#contact"
            className="inline-block bg-green-600 hover:bg-green-400 hover:text-black text-white px-8 py-3 rounded-lg shadow-md hover:shadow-green-400/50 transition duration-300 text-lg"
          >
            Let’s Connect
          </a>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
            alt="About Neel"
            className="rounded-xl shadow-lg shadow-green-400/40 transform hover:scale-105 transition duration-500 max-h-[500px] object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
