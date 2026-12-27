
const Skills = () => {

  const skillGroups = [
    {
      title: "Frontend Development",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"]
    },
    {
      title: "Programming",
      skills: ["Python", "Java"]
    },
    {
      title: "Database",
      skills: ["SQL"]
    },
    {
      title: "Tools & Technologies",
      skills: ["VS Code", "Git", "GitHub"]
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-[#080b14]">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-widest">
            What I Know
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            My <span className="text-cyan-400">Skills</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="p-7 rounded-2xl bg-[#111827] border border-white/10 hover:border-cyan-400/50 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-3xl mb-5 text-cyan-400">
                ✦
              </div>

              <h3 className="text-xl text-white font-bold mb-6">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 rounded-lg text-sm bg-cyan-400/10 text-cyan-300 border border-cyan-400/20"
                  >
                    {skill}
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

export default Skills;
