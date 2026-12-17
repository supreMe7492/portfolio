export default function About() {
  return (
    <section
      id="about"
      className="bg-[#F5F3ED] text-[#171717] px-6 md:px-12 py-24 border-b-2 border-black"
    >
      <div className="max-w-7xl mx-auto">
        <p data-reveal className="font-black text-xs tracking-widest mb-12">
          02 / A LITTLE ABOUT ME
        </p>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          {/* LEFT */}
          <div data-reveal>
            <h2 className="text-5xl md:text-7xl font-black tracking-[-0.06em] leading-[0.95]">
              More than
              <br />
              just writing
              <br />
              <span className="text-blue-600">code.</span>
            </h2>

            <div className="mt-10 bg-[#D6E5FF] border-2 border-black p-6 shadow-[6px_6px_0px_#171717]">
              <p className="text-sm font-black tracking-widest mb-3">
                WHAT DRIVES ME
              </p>

              <p className="text-xl md:text-2xl font-bold leading-snug">
                Building things is fun.
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div
            data-reveal
            className="flex flex-col justify-center gap-7 text-neutral-700 text-base md:text-lg leading-relaxed"
          >
            <p>I'm a student who enjoys turning ideas into working software.</p>

            <p>
              I've spent time exploring full-stack development, building
              applications, working with databases, and figuring out how
              different pieces of a system fit together.
            </p>

            <p className="font-bold text-[#171717]">
              I'm still learning, experimenting, and figuring things out. I
              believe the best way to grow as a developer is to keep building,
              stay curious, and understand the things beneath the surface.
            </p>
          </div>
        </div>

        {/* BOTTOM STRIP */}
        <div
          data-reveal
          className="mt-20 border-t-2 border-black pt-5 flex flex-wrap justify-between gap-4 text-xs font-black tracking-widest"
        >
          <span>STUDENT OF CSIT</span>
          <span>BUILDER BY CURIOSITY ✳</span>
        </div>
      </div>
    </section>
  );
}
