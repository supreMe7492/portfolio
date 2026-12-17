const projects = [
  {
    number: "01",
    name: "Waldo",
    type: "FULL-STACK APPLICATION",
    description:
      "A browser-based Where's Waldo game. Find hidden characters across illustrated maps, compete against the clock, and climb the leaderboard.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Prisma"],
    live: "",
    repositories: [
      {
        name: "FRONTEND",
        url: "https://github.com/supreMe7492/waldo-app",
      },
      {
        name: "BACKEND",
        url: "https://github.com/supreMe7492/waldo-api",
      },
    ],
  },

  {
    number: "02",
    name: "Blog Platform",
    type: "FULL-STACK WEB APPLICATION",
    description:
      "A full-stack blogging application where users can create, manage, edit, and delete posts. Built with a focus on authentication, protected routes, and secure user access.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Prisma"],
    live: "",
    repositories: [
      {
        name: "FRONTEND",
        url: "https://github.com/supreMe7492/blog-page",
      },
      {
        name: "BACKEND",
        url: "https://github.com/supreMe7492/blog-api",
      },
    ],
  },
];

export default function Work() {
  return (
    <section
      id="work"
      className="bg-[#D6E5FF] border-y-2 border-black px-6 md:px-12 py-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* SECTION HEADER */}
        <div data-reveal className="mb-16">
          <p className="text-xs font-black tracking-widest mb-5">
            01 / SELECTED WORK
          </p>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-none">
              Things I've built<span className="text-blue-600">.</span>
            </h2>

            <p className="font-bold text-sm text-neutral-700">
              A SMALL COLLECTION OF MY WORK.
            </p>
          </div>
        </div>

        {/* PROJECT LIST */}
        <div className="border-t-2 border-black">
          {projects.map((project) => (
            <article
              key={project.number}
              data-reveal
              className="group border-b-2 border-black py-9 md:py-12 grid md:grid-cols-[90px_1fr_auto] gap-5 md:gap-10 items-start"
            >
              {/* NUMBER */}
              <span className="text-sm font-black text-blue-600">
                / {project.number}
              </span>

              {/* DETAILS */}
              <div>
                <p className="text-xs font-black tracking-widest text-neutral-600 mb-3">
                  {project.type}
                </p>

                <h3 className="text-3xl md:text-5xl font-black tracking-tight group-hover:text-blue-700 transition-colors">
                  {project.name}
                </h3>

                <p className="mt-5 text-base md:text-lg text-neutral-700 max-w-2xl leading-relaxed">
                  {project.description}
                </p>

                {/* TECH STACK */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-[#F5F3ED] border-2 border-black px-3 py-1.5 text-xs font-bold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* LINKS */}
              <div className="flex flex-wrap md:flex-col gap-4 md:items-end mt-3 md:mt-0">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer">
                    LIVE DEMO ↗
                  </a>
                )}

                {project.repositories.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-black text-sm hover:text-blue-700 transition-colors"
                  >
                    {repo.name} ↗
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* FOOTER */}
        <div
          data-reveal
          className="mt-10 flex flex-col sm:flex-row justify-between gap-4"
        >
          <p className="text-sm font-bold text-neutral-700">
            MORE PROJECTS COMING AS I BUILD.
          </p>

          <a
            href="https://github.com/supreMe7492"
            target="_blank"
            rel="noreferrer"
            className="font-black text-sm hover:text-blue-700 transition-colors"
          >
            EXPLORE GITHUB ↗
          </a>
        </div>
      </div>
    </section>
  );
}
