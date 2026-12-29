
const Projects = () => {

  const projects = [
    {
      number: "01",
      title: "Personal Portfolio Website",
      category: "Frontend Development",
      description:
        "A personal portfolio website showcasing my introduction, skills, education and professional journey through a clean and responsive design.",
      technologies: ["React", "Tailwind CSS", "JavaScript"],
      status: "In Progress"
    },
    {
      number: "02",
      title: "Frontend Development",
      category: "Internship Experience",
      description:
        "Practical frontend development experience gained during my virtual internship at Axis IT Solutions, focusing on modern web development.",
      technologies: ["HTML", "CSS", "JavaScript"],
      status: "Internship"
    }
  ];

  return (
    <section
      id="projects"
      className="py-24 px-6 bg-[#F5F7FA]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">

          <p className="text-[#0D9488] font-semibold uppercase tracking-[3px] text-sm">
            My Recent Work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#142D4E] mt-4">
            My <span className="text-[#0D9488]">Projects</span>
          </h2>

          <div className="w-20 h-1 bg-[#0D9488] mx-auto mt-5 rounded-full"></div>

          <p className="text-[#64748B] mt-6 max-w-xl mx-auto leading-7">
            A collection of my learning experiences and
            frontend development work.
          </p>

        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project) => (
            <div
              key={project.number}
              className="group p-8 md:p-10 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#0D9488] hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >

              {/* Number and Status */}
              <div className="flex justify-between items-center mb-8">

                <span className="text-5xl font-bold text-[#0D9488]/20">
                  {project.number}
                </span>

                <span className="text-xs font-semibold px-4 py-2 rounded-full bg-[#E2F3F1] text-[#0D9488]">
                  {project.status}
                </span>

              </div>

              {/* Category */}
              <p className="text-[#0D9488] font-semibold text-sm mb-3">
                {project.category}
              </p>

              {/* Title */}
              <h3 className="text-2xl font-bold text-[#142D4E] mb-4 group-hover:text-[#0D9488] transition">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-[#64748B] leading-7 mb-7">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-3">

                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-sm font-medium px-3 py-2 rounded-lg bg-[#F5F7FA] text-[#263445] border border-[#E2E8F0] hover:border-[#0D9488] hover:text-[#0D9488] transition"
                  >
                    {tech}
                  </span>
                ))}

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;
