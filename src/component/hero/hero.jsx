
const Hero = () => {
    return (
        <section className="mt-12 flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
            <div className="grow">
                <h1 className="my-6 text-[2.85rem] leading-[3.3rem] text-(--title) font-bold">
                    I am Mohamed Khalil
                </h1>

                <p className="mb-8 text-[0.9rem] leading-[1.65rem] text-(--subtitle)">
                    front end developer specializing in React js , building responsive UIs
                </p>

                <div className="flex flex-wrap items-center gap-6 text-[1.3rem] text-(--subtitle)">
                    <div className="icon-github inline-block cursor-pointer transition-colors duration-300 hover:scale-110 hover:text-(--icon-hover)" />
                    <div className="icon-linkedin inline-block cursor-pointer transition-transform duration-300 hover:scale-110 hover:text-(--icon-hover)" />
                    <button className="text-[1rem] text-(--title) font-medium">
                        Download CV
                    </button>
                </div>
            </div>

            <div className="shrink-0">
                <div className="flex items-end gap-[0.6rem]">
                    <img
                        src="./me.png"
                        alt="Mohamed Khalil"
                        className="mr-[0.6rem] h-auto w-75 max-w-full rounded-full border border-[darkorange] p-px shadow-[2px_2px_40px_rgba(203,200,200,0.568)_inset] aspect-square object-cover"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;