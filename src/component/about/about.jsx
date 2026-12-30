const About = () => {
  return (
    <section id="about" className="py-2">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-4xl font-bold tracking-tight text-(--title) sm:text-5xl">
          About Me
        </h2>
        <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-(--blue)" />
      </div>

      <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-(--border) bg-(--bgHeader)/40 px-6 py-7 sm:px-9 sm:py-8">
        <p className="text-base leading-8 text-(--subtitle) sm:text-[1.05rem]">
          I'm a front-end developer whose curiosity started with turning static
          layouts into interfaces people can actually rely on. Computer Science
          at El Shorouk Academy gave me the fundamentals, my training at Web
          Masters sharpened how I structure components, and building an
          e-commerce app alongside a collaborative automotive-services
          graduation project—with back-end and mobile sides—taught me where real
          UI work lives: clean API integration, steady state, and responsive
          layouts across screens.
        </p>
      </div>
    </section>
  );
};

export default About;