
const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-28 pb-16 px-6 bg-[#080b14]"
    >
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <p className="text-cyan-400 font-semibold tracking-widest uppercase mb-5">
            Welcome to my portfolio
          </p>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Rudransh Singh
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 mt-6">
            Frontend Developer
          </h2>

          <p className="text-gray-400 mt-6 leading-8 max-w-lg">
            I am a BCA student passionate about web development
            and creating modern, responsive and user-friendly
            digital experiences.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">

            <a
              href="#contact"
              className="px-7 py-3 rounded-lg bg-cyan-400 text-black font-bold hover:bg-cyan-300 transition"
            >
              Hire Me →
            </a>

            <a
              href="/Rudransh-Singh-Resume.pdf"
              download
              className="px-7 py-3 rounded-lg border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
            >
              Download CV ↓
            </a>

          </div>

          <div className="flex gap-6 mt-10 text-gray-400">
            <a
              href="https://www.linkedin.com/in/rudransh-singh-43bb81380/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400"
            >
              LinkedIn ↗
            </a>
            <a
              href="mailto:rudransh276131@gmail.com"
              className="hover:text-cyan-400"
            >
              Email ↗
            </a>
          </div>
        </div>

        {/* Right Visual */}
        <div className="flex justify-center">
          <div className="w-72 h-72 md:w-96 md:h-96 rounded-full border border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 flex items-center justify-center shadow-[0_0_80px_rgba(34,211,238,0.15)]">
            <div className="w-60 h-60 md:w-80 md:h-80 rounded-full border border-cyan-400/40 bg-[#111827] flex items-center justify-center">
              <span className="text-8xl md:text-9xl font-bold text-cyan-400">
                RS
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Home;
