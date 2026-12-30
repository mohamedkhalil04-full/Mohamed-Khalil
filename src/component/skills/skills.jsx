const skillGroups = [
  {
    title: "Frameworks & Libraries",
    items: [
      { name: "React", iconClass: "" },
      { name: "Tailwind CSS", iconClass: "" },
      { name: "Bootstrap", iconClass: "" },
    ],
  },
  {
    title: "Core Foundations & APIs",
    items: [
      { name: "HTML", iconClass: "" },
      { name: "CSS", iconClass: "" },
      { name: "JavaScript", iconClass: "" },
      { name: "APIs", iconClass: "" },
    ],
  },
  {
    title: "Tools & Workflow",
    items: [
      { name: "Git", iconClass: "" },
      { name: "GitHub", iconClass: "" },
      { name: "Postman", iconClass: "" },
      { name: "Swagger", iconClass: "" },
      { name: "Hoppscotch", iconClass: "" },
      { name: "VS Code", iconClass: "" },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-2">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-4xl font-bold tracking-tight text-(--title) sm:text-5xl">
          My Skills
        </h2>
        <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-(--blue)" />
      </div>

      <div className="mx-auto mt-10 max-w-5xl space-y-8">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-2xl border border-(--border) bg-(--bgHeader)/40 p-5 sm:p-7"
          >
            <h3 className="mb-4 text-lg font-semibold text-(--title) sm:text-xl">
              {group.title}
            </h3>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {group.items.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-3 rounded-xl border border-(--border) bg-(--secondary) px-4 py-3 transition-colors duration-200 hover:border-(--blue)/60"
                >
                  {/* مكان محجوز للأيقونة: ضع أيقونتك أو كلاس icon-* هنا */}
                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-dashed border-(--border) bg-(--bgHeader)/60 text-base text-(--title) ${skill.iconClass}`}
                  />
                  <span className="text-sm font-medium text-(--title) sm:text-[0.95rem]">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;