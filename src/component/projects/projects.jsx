const projects = [
  {
    id: 1,
    title: "E-Commerce",
    description:
      "ddddddddddtoibndtobsdihbmpbpryuhbmtbmudgubspsnrrybpuyrhbrjb",
    image: "./1.jpg", // حط هنا صورة مشروع ال e-commerce
    alt: "e-commerce",
    liveLink: "", // حط هنا لينك ال Live Demo
    githubLink: "", // حط هنا لينك ال GitHub Repo
    moreLink: "", // حط هنا لينك التفاصيل إن وجد
  },
  {
    id: 2,
    title: "CareBox",
    description:
      "ddddddddddtoibndtobsdihbmpbpryuhbmtbmudgubspsnrrybpuyrhbrjb",
    image: "./1.jpg", // حط هنا صورة مشروع ال carebox
    alt: "carebox",
    liveLink: "", // حط هنا لينك ال Live Demo
    githubLink: "", // حط هنا لينك ال GitHub Repo
    moreLink: "", // حط هنا لينك التفاصيل إن وجد
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-2">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-4xl font-bold tracking-tight text-(--title) sm:text-5xl">
          My Projects
        </h2>
        <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-(--blue)" />
      </div>

      <div className="mx-auto mt-8 grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-[rgba(93,188,252,0.3)] bg-[linear-gradient(rgba(255,255,255,0.05),rgba(255,255,255,0.05))] shadow-[-1px_1px_1px_rgba(0,0,0,0.16),1px_1px_1px_rgba(0,0,0,0.15)] transition duration-300 hover:scale-[1.01] hover:border-(--blue)"
          >
            <div className="w-full overflow-hidden">
              <img
                src={project.image}
                alt={project.alt}
                className="h-44 w-full object-cover transition-transform duration-300 hover:scale-105 sm:h-48 lg:h-52"
              />
            </div>

            <div className="flex grow flex-col justify-between p-5">
              <div>
                <h3 className="text-xl font-bold text-(--title) sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-2 mb-4 line-clamp-2 wrap-break-word text-sm leading-6 text-(--subtitle)">
                  {project.description}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-(--border) pt-3.5">
                <div className="flex items-center gap-4">
                  <a
                    href={project.liveLink}
                    aria-label={`${project.title} live demo`}
                    className="icon-link inline-block text-xl text-(--subtitle) transition-transform duration-200 hover:scale-110 hover:text-(--icon-hover)"
                  />
                  <a
                    href={project.githubLink}
                    aria-label={`${project.title} github repository`}
                    className="icon-github inline-block text-xl text-(--subtitle) transition-transform duration-200 hover:scale-110 hover:text-(--icon-hover)"
                  />
                </div>

                <a
                  href={project.moreLink}
                  className="inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-(--blue) transition-opacity hover:opacity-80"
                >
                  <span>more</span>
                  <span className="icon-arrow-right text-sm" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;