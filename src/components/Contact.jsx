const email = "supremeraut94@gmail.com";

export default function Contact() {
  return (
    <footer
      id="contact"
      className="bg-[#D6E5FF] text-[#171717] px-6 md:px-12 pt-24 pb-8 border-t-2 border-black"
    >
      <div className="max-w-7xl mx-auto">
        <p data-reveal className="font-black text-xs tracking-widest mb-12">
          03 / GET IN TOUCH
        </p>

        <div className="grid lg:grid-cols-2 gap-12 items-end">
          <div data-reveal>
            <h2 className="text-6xl md:text-8xl font-black tracking-[-0.07em] leading-[0.85]">
              Let's
              <br />
              talk<span className="text-blue-600">.</span>
            </h2>

            <p className="mt-8 text-lg md:text-xl max-w-md leading-relaxed text-neutral-700">
              Have an opportunity, a project idea? My inbox is always open.
            </p>
          </div>

          <div data-reveal className="flex flex-col gap-4">
            <a
              href={`mailto:${email}`}
              className="flex items-center justify-between bg-[#F5F3ED] border-2 border-black p-5 md:p-7 font-black text-lg md:text-2xl shadow-[6px_6px_0px_#171717] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            >
              <span>EMAIL ME</span>
              <span>↗</span>
            </a>

            <a
              href="https://github.com/supreMe7492"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between bg-[#2563EB] text-white border-2 border-black p-5 md:p-7 font-black text-lg md:text-2xl hover:bg-black transition-colors"
            >
              <span>GITHUB</span>
              <span>↗</span>
            </a>
          </div>
        </div>

        <div
          data-reveal
          className="mt-24 pt-6 border-t-2 border-black flex flex-col sm:flex-row justify-between gap-4 text-xs font-black tracking-widest"
        >
          <span>© {new Date().getFullYear()} SUPRIME</span>

          <a href="#top" className="hover:text-blue-700 transition-colors">
            BACK TO TOP ↑
          </a>

          <span>DESIGNED & BUILT BY SUPRIME.</span>
        </div>
      </div>
    </footer>
  );
}
