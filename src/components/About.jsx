
const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-[#0b1020]">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-cyan-400 tracking-widest uppercase">
            Discover My Journey
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            About <span className="text-cyan-400">Me</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h3 className="text-3xl font-bold text-white mb-6">
              Building Digital Experiences
            </h3>

            <p className="text-gray-400 leading-8 mb-5">
              I'm Rudransh Singh, a Bachelor of Computer
              Applications (BCA) student at the University
              of Lucknow, with a strong interest in frontend
              development and modern web technologies.
            </p>

            <p className="text-gray-400 leading-8">
              I completed virtual internship training at
              Axis IT Solutions, where I worked on frontend
              development and created a personal portfolio
              website.
            </p>

            <a
              href="#contact"
              className="inline-block mt-8 text-cyan-400 border-b border-cyan-400 pb-1 hover:text-white transition"
            >
              Let's Connect →
            </a>
          </div>

          <div className="grid grid-cols-2 gap-5">

            {[
              ["BCA", "Education"],
              ["2028", "Graduation"],
              ["Frontend", "Career Interest"],
              ["Axis IT Solutions", "Internship"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="p-6 rounded-2xl bg-[#111827] border border-white/10 hover:border-cyan-400/50 transition"
              >
                <h3 className="text-xl font-bold text-cyan-400">
                  {value}
                </h3>
                <p className="text-gray-400 mt-3 text-sm">
                  {label}
                </p>
              </div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
