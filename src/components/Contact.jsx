
const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-[#F5F7FA]"
    >
      <div className="max-w-5xl mx-auto text-center">

        {/* Heading */}
        <p className="text-[#0D9488] font-semibold tracking-[3px] uppercase text-sm">
          Get In Touch
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-[#142D4E] mt-4 mb-6">
          Let's Work <span className="text-[#0D9488]">Together</span>
        </h2>

        <div className="w-20 h-1 bg-[#0D9488] mx-auto rounded-full mb-6"></div>

        <p className="text-[#64748B] max-w-xl mx-auto leading-8 mb-12">
          Have an opportunity, project or idea?
          Feel free to connect with me. I'd love to hear from you.
        </p>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-2 gap-6 text-left">

          {/* Email */}
          <a
            href="mailto:rudransh276131@gmail.com"
            className="p-7 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm hover:border-[#0D9488] hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
          >
            <span className="text-3xl text-[#0D9488]">✉</span>

            <h3 className="text-[#142D4E] text-xl font-bold mt-5">
              Email Me
            </h3>

            <p className="text-[#64748B] mt-2 break-all">
              rudransh276131@gmail.com
            </p>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/rudransh-singh-43bb81380/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-7 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm hover:border-[#0D9488] hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
          >
            <span className="text-3xl font-bold text-[#0D9488]">
              in
            </span>

            <h3 className="text-[#142D4E] text-xl font-bold mt-5">
              LinkedIn
            </h3>

            <p className="text-[#64748B] mt-2">
              Connect with me professionally
            </p>
          </a>

        </div>

        {/* Social Buttons */}
        <div className="flex flex-wrap justify-center gap-5 mt-8">

          <a
            href="https://www.linkedin.com/in/rudransh-singh-43bb81380/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg bg-[#142D4E] text-white font-semibold hover:bg-[#1E426D] transition duration-300"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://github.com/rudransh276131-developer"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg bg-[#263445] text-white font-semibold hover:bg-[#142D4E] transition duration-300"
          >
            GitHub ↗
          </a>

        </div>

        {/* Email Button */}
        <a
          href="mailto:rudransh276131@gmail.com?subject=Portfolio%20Enquiry"
          className="inline-block mt-8 px-9 py-4 rounded-lg bg-[#0D9488] text-white font-bold hover:bg-[#0F766E] hover:shadow-lg transition duration-300"
        >
          Send Me an Email →
        </a>

      </div>
    </section>
  );
};

export default Contact;
