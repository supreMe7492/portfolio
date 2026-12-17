const technologies = [
  { name: "JavaScript", style: "bg-[#F7DF1E]" },
  { name: "React", style: "bg-white" },
  { name: "Node.js", style: "bg-white" },
  { name: "Express", style: "bg-[#F5F3ED]" },
  { name: "PostgreSQL", style: "bg-white" },
  { name: "Prisma", style: "bg-[#F5F3ED]" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="min-h-[85vh] bg-[#F5F3ED] text-[#171717] px-6 md:px-12 py-16 md:py-20 flex items-center"
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* INTRO GRID */}
        <div className="grid lg:grid-cols-[1.4fr_0.6fr] gap-14 lg:gap-12 items-center">
          {/* LEFT */}
          <div data-reveal>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-3 h-3 bg-green-500 border border-black rounded-full" />
              <span className="font-bold text-xs md:text-sm tracking-widest">
                STUDENT / DEVELOPER
              </span>
            </div>

            <h1 className="font-black text-[clamp(3.5rem,7.5vw,7rem)] leading-[0.88] tracking-[-0.07em]">
              Hey, I'm
              <br />
              <span className="text-blue-600">Suprime.</span>
              <br />
              I build things
              <br />
              for the web<span className="text-blue-600">.</span>
            </h1>

            <p className="text-lg md:text-xl leading-relaxed text-neutral-700 max-w-xl mt-8">
              A CSIT student exploring software development, building full-stack
              applications, and figuring out how things work under the hood.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="#work"
                className="bg-blue-600 text-white border-2 border-black px-6 py-4 font-black shadow-[5px_5px_0px_#171717] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
              >
                VIEW MY WORK ↘
              </a>

              <a
                href="https://github.com/supreMe7492"
                target="_blank"
                rel="noreferrer"
                className="bg-white border-2 border-black px-6 py-4 font-black hover:bg-black hover:text-white transition-colors"
              >
                GITHUB ↗
              </a>
            </div>
          </div>

          {/* RIGHT - TOOLBOX */}
          <div
            data-reveal
            className="w-full max-w-md lg:justify-self-end"
          >
            <div className="bg-[#D6E5FF] border-2 border-black p-6 md:p-8 shadow-[7px_7px_0px_#171717]">
              <div className="flex justify-between items-center border-b-2 border-black pb-4 mb-6">
                <span className="font-black text-sm tracking-widest">
                  MY TOOLBOX
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {technologies.map((tech) => (
                  <span
                    key={tech.name}
                    className={`${tech.style} border-2 border-black px-4 py-3 font-black text-sm md:text-base shadow-[3px_3px_0px_#171717] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all`}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>

              <div className="mt-8 border-t-2 border-black pt-5">
                <p className="font-black text-xs tracking-widest mb-3">
                  CURRENTLY EXPLORING
                </p>

                <p className="font-bold text-neutral-700 leading-relaxed">
                  C / C++ · Systems programming
                </p>
              </div>

              <div className="mt-8 flex justify-between items-center">
                <span className="font-black text-xs">ALWAYS LEARNING</span>
                <span className="text-2xl font-black text-blue-600">✳</span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM STRIP */}
        <div
          data-reveal
          className="mt-20 border-t-2 border-black pt-5 flex justify-between text-xs font-black tracking-widest"
        >
          <span>BASED IN NEPAL</span>
          <span>BUILDING & LEARNING</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </div>
    </section>
  );
}
