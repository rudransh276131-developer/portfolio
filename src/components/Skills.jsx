
const Skills = () => {

  const skillGroups = [
    {
      title: "Frontend Development",
      icon: "✦",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"]
    },
    {
      title: "Programming",
      icon: "⌘",
      skills: ["Python", "Java"]
    },
    {
      title: "Tools & Technologies",
      icon: "⚙",
      skills: ["VS Code", "Git", "GitHub"]
    },
    {
      title: "Currently Learning",
      icon: "↗",
      skills: ["SQL"]
    }
  ];

  return (
    <section
      id="skills"
      className="py-24 px-6 bg-[#F5F7FA]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="text-[#0D9488] font-semibold uppercase tracking-[3px] text-sm">
            What I Know
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#142D4E] mt-4">
            My <span className="text-[#0D9488]">Skills</span>
          </h2>

          <div className="w-20 h-1 bg-[#0D9488] mx-auto mt-5 rounded-full"></div>

          <p className="text-[#64748B] mt-6 max-w-xl mx-auto leading-7">
            Technologies and tools I use while learning
            and building web development projects.
          </p>

        </div>

        {/* Skill Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {skillGroups.map((group) => (

            <div
              key={group.title}
              className="p-7 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#0D9488] hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl"
            >

              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-[#E2F3F1] text-3xl mb-6 text-[#0D9488]">
                {group.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl text-[#142D4E] font-bold mb-7">
                {group.title}
              </h3>

              {/* Skills */}
              <div className="flex flex-wrap gap-3">

                {group.skills.map((skill) => (

                  <span
                    key={skill}
                    className="px-3 py-2 rounded-lg text-sm font-medium bg-[#F5F7FA] text-[#263445] border border-[#E2E8F0] hover:border-[#0D9488] hover:text-[#0D9488] transition"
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
