
const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-[#080b14]">
      <div className="max-w-5xl mx-auto text-center">

        <p className="text-cyan-400 tracking-widest uppercase">
          Get In Touch
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
          Let's Work <span className="text-cyan-400">Together</span>
        </h2>

        <p className="text-gray-400 max-w-xl mx-auto leading-8 mb-12">
          Have an opportunity, project or idea?
          Feel free to connect with me. I'd love to hear from you.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 text-left">

          <a
            href="mailto:rudransh276131@gmail.com"
            className="p-7 rounded-2xl bg-[#111827] border border-white/10 hover:border-cyan-400 transition"
          >
            <span className="text-3xl text-cyan-400">✉</span>
            <h3 className="text-white text-xl font-bold mt-5">
              Email Me
            </h3>
            <p className="text-gray-400 mt-2 break-all">
              rudransh276131@gmail.com
            </p>
          </a>

          <a
            href="https://www.linkedin.com/in/rudransh-singh-43bb81380/"
            target="_blank"
            rel="noreferrer"
            className="p-7 rounded-2xl bg-[#111827] border border-white/10 hover:border-cyan-400 transition"
          >
            <span className="text-3xl text-cyan-400">in</span>
            <h3 className="text-white text-xl font-bold mt-5">
              LinkedIn
            </h3>
            <p className="text-gray-400 mt-2">
              Connect with me professionally
            </p>
          </a>

        </div>

        <a
          href="mailto:rudransh276131@gmail.com?subject=Portfolio%20Enquiry"
          className="inline-block mt-10 px-9 py-4 rounded-lg bg-cyan-400 text-black font-bold hover:bg-cyan-300 transition"
        >
          Send Me an Email →
        </a>

      </div>
    </section>
  );
};

export default Contact;
