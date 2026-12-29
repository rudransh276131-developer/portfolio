
const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-28 pb-16 px-6 bg-[#F5F7FA]"
    >
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>

          <p className="text-[#0D9488] font-semibold tracking-widest uppercase mb-5 text-sm">
            Welcome to my portfolio
          </p>

          <h1 className="text-5xl md:text-7xl font-bold text-[#142D4E] leading-tight">
            Hi, I'm <br />

            <span className="text-[#0D9488]">
              Rudransh Singh
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-[#142D4E] font-semibold mt-6">
            Frontend Developer
          </h2>

          <p className="text-[#64748B] mt-6 leading-8 max-w-lg text-base md:text-lg">
            I am a BCA student at the University of Lucknow,
            passionate about web development and creating
            modern, responsive and user-friendly digital experiences.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-9">

            <a
              href="#contact"
              className="px-7 py-3 rounded-lg bg-[#0D9488] text-white font-semibold hover:bg-[#0F766E] transition duration-300 shadow-md"
            >
              Hire Me →
            </a>

            <a
              href="/Rudransh_Singh_CV.pdf"
              download="Rudransh_Singh_CV.pdf"
              className="px-7 py-3 rounded-lg border-2 border-[#142D4E] text-[#142D4E] font-semibold hover:bg-[#142D4E] hover:text-white transition duration-300"
            >
              Download CV ↓
            </a>

          </div>

          {/* Social Links */}
          <div className="flex flex-wrap gap-7 mt-10 text-[#64748B] font-medium">

            <a
              href="https://www.linkedin.com/in/rudransh-singh-43bb81380/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0D9488] transition"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com/rudransh276131-developer"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0D9488] transition"
            >
              GitHub ↗
            </a>

            <a
              href="mailto:rudransh276131@gmail.com"
              className="hover:text-[#0D9488] transition"
            >
              Email ↗
            </a>

          </div>

        </div>

        {/* Right Visual */}
        <div className="flex justify-center items-center">

          <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-[#E2F3F1] border border-[#BFE3DE] flex items-center justify-center shadow-[0_15px_50px_rgba(13,148,136,0.10)]">

            <div className="w-60 h-60 md:w-80 md:h-80 rounded-full bg-white border-2 border-[#BFE3DE] flex items-center justify-center shadow-sm">

              <span className="text-8xl md:text-9xl font-bold text-[#142D4E]">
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
