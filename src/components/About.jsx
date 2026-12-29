
const About = () => {
  const details = [
    ["BCA", "Education"],
    ["2028", "Graduation"],
    ["Frontend", "Career Interest"],
    ["Axis IT Solutions", "Internship"],
  ];

  return (
    <section
      id="about"
      className="py-24 px-6 bg-[#F5F7FA]"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">

          <p className="text-[#0D9488] font-semibold tracking-[3px] uppercase text-sm">
            Discover My Journey
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#142D4E] mt-4">
            About <span className="text-[#0D9488]">Me</span>
          </h2>

          <div className="w-20 h-1 bg-[#0D9488] mx-auto mt-5 rounded-full"></div>

        </div>

        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* Left Content */}
          <div>

            <h3 className="text-3xl font-bold text-[#142D4E] mb-7">
              Building Digital Experiences
            </h3>

            <p className="text-[#64748B] text-base md:text-lg leading-8 mb-6">
              I'm Rudransh Singh, a Bachelor of Computer
              Applications (BCA) student at the University
              of Lucknow, with a strong interest in frontend
              development and modern web technologies.
            </p>

            <p className="text-[#64748B] text-base md:text-lg leading-8">
              I completed virtual internship training at
              Axis IT Solutions, where I worked on frontend
              development and created a personal portfolio
              website.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-9 text-[#0D9488] font-semibold border-b border-[#0D9488] pb-2 hover:text-[#142D4E] hover:border-[#142D4E] transition duration-300"
            >
              Let's Connect <span>→</span>
            </a>

          </div>

          {/* Right Information Cards */}
          <div className="grid grid-cols-2 gap-5">

            {details.map(([value, label]) => (
              <div
                key={label}
                className="p-6 md:p-7 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm hover:border-[#0D9488] hover:shadow-lg hover:-translate-y-1 transition duration-300"
              >

                <h3 className="text-xl md:text-2xl font-bold text-[#0D9488]">
                  {value}
                </h3>

                <p className="text-[#142D4E] mt-4 text-sm md:text-base font-medium">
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
