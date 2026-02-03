const About = () => {
  return (
    <section className="py-20 bg-background-dark" id="about">
      <div className="max-w-[1200px] mx-auto px-4 md:px-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="rounded-xl overflow-hidden border-2 border-gold/20">
              <img
                className="w-full h-[500px] object-cover"
                data-alt="Close up of high quality cocktail ingredients like citrus and botanicals"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHFSK5ViJvveh7YBzkq2mFTPL0UeOCksPaGvIpZXrRi98kTJAHbF8emaBPT4uc-WErM886l0FjGgG1T0aRYb85rBLuyWFtwOyWTG5ptafdJbOE_44tbjQVn1hIh4MyRV2ntgxSEMwhuj8sj8dCLniuoNG0UwZXUVK1UX_YDNDKOGVTCL4QDeQVruejLKLPwMQ5L379s7dM-tGbpzQHVmQL9EJvIojcmWeHyqftIhnGpjIqTjeNSvmP4vvwxRGS3ZvMetm0UXjTKct8"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary p-6 rounded-lg hidden md:block">
              <p className="text-4xl font-black italic">10+</p>
              <p className="text-sm uppercase font-bold">Years of Craft</p>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-white text-4xl font-bold leading-tight tracking-[-0.015em]">The Speakeasy Experience</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Step behind the velvet curtain into a world of refined tastes. Our workshops aren't just classes; they're an immersion into the history and chemistry of fine spirits.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Crafting memories, one shake at a time. Our workshops provide everything you need to become a home bar pro, from professional copper tools to top-shelf garnishes and rare botanicals.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gold">check_circle</span>
                <span className="text-sm font-medium">Expert Tutors</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gold">check_circle</span>
                <span className="text-sm font-medium">Premium Spirits</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gold">check_circle</span>
                <span className="text-sm font-medium">All Tools Provided</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gold">check_circle</span>
                <span className="text-sm font-medium">Signature Recipes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
