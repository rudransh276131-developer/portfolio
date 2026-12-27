
const Footer = () => {
  return (
    <footer className="bg-[#0b1020] border-t border-white/10 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5">

        <h2 className="text-xl font-bold text-white">
          Rudransh<span className="text-cyan-400">.</span>
        </h2>

        <p className="text-gray-500 text-sm text-center">
          © {new Date().getFullYear()} Rudransh Singh. All Rights Reserved.
        </p>

        <a
          href="#home"
          className="text-cyan-400 hover:text-white transition"
        >
          Back to Top ↑
        </a>

      </div>
    </footer>
  );
};

export default Footer;
