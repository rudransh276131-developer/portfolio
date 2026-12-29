

const skills = [
  {
    icon: "✦",
    title: "Frontend Development",
    items: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"],
  },
  {
    icon: "⌘",
    title: "Programming",
    items: ["Python", "Java"],
  },
  {
    icon: "⚙",
    title: "Tools & Technologies",
    items: ["VS Code", "Git", "GitHub"],
  },
  {
    icon: "↗",
    title: "Currently Learning",
    items: ["SQL"],
  },
];

const projects = [
  {
    number: "01",
    category: "Frontend Development",
    title: "Personal Portfolio Website",
    description:
      "A personal portfolio website showcasing my introduction, skills, education and professional journey through a clean and responsive design.",
    tags: ["React", "Tailwind CSS", "JavaScript"],
    status: "In Progress",
  },
  {
    number: "02",
    category: "Internship Experience",
    title: "Frontend Development",
    description:
      "Practical frontend development experience gained during my virtual internship at Axis IT Solutions, focusing on modern web development.",
    tags: ["HTML", "CSS", "JavaScript"],
    status: "Internship",
  },
];

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">RUDRA<span>.</span></a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
      </div>

      <a href="#contact" className="nav-button">
        Let's Talk <span>→</span>
      </a>
    </nav>
  );
}

function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <span className="section-label">{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Home() {
  return (
    <section id="home" className="home-section">
      <div className="home-content">
        <span className="hero-tag">HELLO, I'M RUDRANSH SINGH</span>

        <h1>
          Building Digital
          <br />
          Experiences with
          <br />
          <span>Frontend Development.</span>
        </h1>

        <p>
          I'm a BCA student and aspiring Frontend Developer
          passionate about creating clean, modern and
          user-friendly web experiences.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            Explore My Work →
          </a>
          <a href="#contact" className="secondary-button">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-decoration">
        <div className="hero-circle">
          <span>RS.</span>
        </div>
        <span className="floating-text">Frontend Developer</span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          label="GET TO KNOW ME"
          title={<>About <span>Me</span></>}
          description="A little introduction about my journey and interests."
        />

        <div className="about-card">
          <div className="about-text">
            <h3>Hello! I'm Rudransh Singh.</h3>

            <p>
              I am currently pursuing Bachelor of Computer
              Applications (BCA) from the University of Lucknow.
              I have a strong interest in frontend development
              and modern web technologies.
            </p>

            <p>
              I enjoy learning new technologies, developing
              websites and improving my programming skills.
              My goal is to become a skilled Frontend Developer
              and build meaningful digital experiences.
            </p>

            <a href="#contact" className="text-link">
              Let's Connect →
            </a>
          </div>

          <div className="about-details">
            <div className="detail-item">
              <span>Name</span>
              <strong>Rudransh Singh</strong>
            </div>
            <div className="detail-item">
              <span>Education</span>
              <strong>Bachelor of Computer Applications</strong>
            </div>
            <div className="detail-item">
              <span>University</span>
              <strong>University of Lucknow</strong>
            </div>
            <div className="detail-item">
              <span>Career Interest</span>
              <strong>Frontend Developer</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section alternate-section">
      <div className="container">
        <SectionHeading
          label="MY ACADEMIC JOURNEY"
          title={<>My <span>Education</span></>}
          description="My educational background and academic journey."
        />

        <div className="education-grid">
          <div className="education-card">
            <span className="education-year">2025 – 2028</span>
            <h3>Bachelor of Computer Applications</h3>
            <p>University of Lucknow</p>
            <span className="education-status">Currently Pursuing</span>
          </div>

          <div className="education-card">
            <span className="education-year">Class XII</span>
            <h3>Intermediate</h3>
            <p>Science with Mathematics</p>
            <span className="education-status">76%</span>
          </div>

          <div className="education-card">
            <span className="education-year">Class X</span>
            <h3>High School</h3>
            <p>Secondary Education</p>
            <span className="education-status">80%</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          label="WHAT I WORK WITH"
          title={<>My <span>Skills</span></>}
          description="Technologies and tools I use while learning and building web development projects."
        />

        <div className="skills-grid">
          {skills.map((group) => (
            <div className="skill-card" key={group.title}>
              <div className="skill-icon">{group.icon}</div>
              <h3>{group.title}</h3>

              <div className="skill-list">
                {group.items.map((item) => (
                  <span className="skill-tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section alternate-section">
      <div className="container">
        <SectionHeading
          label="MY RECENT WORK"
          title={<>My <span>Projects</span></>}
          description="A collection of my learning experiences and frontend development work."
        />

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span className="project-number">
                  {project.number}
                </span>
                <span className="project-status">
                  {project.status}
                </span>
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          label="GET IN TOUCH"
          title={<>Let's Work <span>Together</span></>}
          description="Have an opportunity or just want to connect? Feel free to reach out."
        />

        <div className="contact-card">
          <div className="contact-info">
            <h3>Let's Connect!</h3>
            <p>
              I'm always interested in learning, collaborating
              and exploring new opportunities.
            </p>

            <a href="mailto:rudransh276131@gmail.com">
              ✉ rudransh276131@gmail.com
            </a>

            <a
              href="https://www.linkedin.com/in/rudransh-singh-43bb81380"
              target="_blank"
              rel="noreferrer"
            >
              ↗ LinkedIn Profile
            </a>

            <a
              href="https://github.com/rudransh276131-developer"
              target="_blank"
              rel="noreferrer"
            >
              ↗ GitHub Profile
            </a>
          </div>

          <div className="contact-action">
            <span>HAVE A PROJECT IN MIND?</span>
            <h3>Let's create something amazing.</h3>
            <a
              href="mailto:rudransh276131@gmail.com"
              className="primary-button"
            >
              Send Me an Email →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">RUDRA<span>.</span></a>
      <p>© {new Date().getFullYear()} Rudransh Singh. All rights reserved.</p>
      <a href="#home">Back to Top ↑</a>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
