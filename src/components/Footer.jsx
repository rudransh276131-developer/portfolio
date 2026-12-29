
const Footer = () => {
  return (
    <footer className="bg-white border-t border-[#E2E8F0] py-8 px-6">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold text-[#142D4E]"
        >
          Rudransh<span className="text-[#0D9488]">.</span>
        </a>

        {/* Copyright */}
        <p className="text-[#64748B] text-sm text-center">
          © {new Date().getFullYear()} Rudransh Singh. All Rights Reserved.
        </p>

        {/* Back to Top */}
        <a
          href="#home"
          className="text-[#0D9488] font-semibold hover:text-[#142D4E] transition duration-300"
        >
          Back to Top ↑
        </a>

      </div>

    </footer>
  );
};

export default Footer;
