
const Projects = () => {

  const projects = [
    {
      number: "01",
      title: "Personal Portfolio Website",
      category: "Frontend Development",
      description:
        "A personal portfolio website showcasing my introduction, skills, education and professional journey.",
      technologies: ["React", "Tailwind CSS", "JavaScript"],
      status: "In Progress"
    },
    {
      number: "02",
      title: "Frontend Development",
      category: "Internship Experience",
      description:
        "Practical frontend development experience gained during my virtual internship at Axis IT Solutions.",
      technologies: ["HTML", "CSS", "JavaScript"],
      status: "Internship"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-[#0b1020]">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-widest">
            My Recent Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            My <span className="text-cyan-400">Projects</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project) => (
            <div
              key={project.number}
              className="group p-8 rounded-2xl bg-[#111827] border border-white/10 hover:border-cyan-400/50 transition duration-300"
            >

              <div className="flex justify-between items-center mb-8">
                <span className="text-4xl font-bold text-cyan-400/40">
                  {project.number}
                </span>

                <span className="text-xs px-3 py-2 rounded-full bg-cyan-400/10 text-cyan-400">
                  {project.status}
                </span>
              </div>

              <p className="text-cyan-400 text-sm mb-3">
                {project.category}
              </p>

              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-7 mb-7">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-sm text-gray-300"
                  >
                    #{tech}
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
