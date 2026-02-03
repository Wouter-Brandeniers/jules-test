const Packages = () => {
  const packages = [
    {
      title: "Foundation",
      description: "Perfect for those starting their home bar journey.",
      price: "75",
      icon: "glass_cup",
      features: ["3 Classic Cocktails", "Shaking & Stirring Basics", "Light Savory Snacks"],
      buttonText: "Book Beginner",
      popular: false
    },
    {
      title: "Tropical Paradise",
      description: "Master the art of Tiki and exotic fruit fusions.",
      price: "95",
      icon: "beach_access",
      features: ["4 Tropical Cocktails", "Rum Blending Techniques", "Gourmet Antipasto Platter", "Take-home Recipe Kit"],
      buttonText: "Book Tropical",
      popular: true
    },
    {
      title: "Molecular Master",
      description: "Advanced techniques for the cocktail enthusiast.",
      price: "125",
      icon: "science",
      features: ["4 Advanced Cocktails", "Foams, Gels & Smoke", "Full Tapas Selection"],
      buttonText: "Book Advanced",
      popular: false
    }
  ];

  return (
    <section className="py-20 bg-[#150a16]" id="packages">
      <div className="max-w-[1200px] mx-auto px-4 md:px-10">
        <div className="text-center mb-16">
          <h2 className="text-white text-4xl font-bold leading-tight mb-4 uppercase italic">Workshop Packages</h2>
          <div className="h-1 w-24 bg-primary mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`flex flex-col p-8 rounded-xl transition-all relative ${
                pkg.popular
                  ? 'bg-primary/10 border-2 border-primary transform md:scale-105 shadow-2xl shadow-primary/20 z-10'
                  : 'bg-background-dark border border-gold/10 hover:border-primary group'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-white whitespace-nowrap">
                  Most Popular
                </div>
              )}
              <span className={`material-symbols-outlined text-5xl mb-6 ${pkg.popular ? 'text-primary' : 'text-gold'}`}>
                {pkg.icon}
              </span>
              <h3 className="text-2xl font-bold mb-2">{pkg.title}</h3>
              <p className={`${pkg.popular ? 'text-gray-400' : 'text-gray-500'} mb-6 text-sm`}>{pkg.description}</p>
              <div className="text-4xl font-black mb-8">
                ${pkg.price} <span className={`text-sm font-normal ${pkg.popular ? 'text-gray-400' : 'text-gray-500'}`}>/ person</span>
              </div>
              <ul className="flex flex-col gap-4 mb-8 flex-1">
                {pkg.features.map((feature, fIndex) => (
                  <li key={fIndex} className={`flex items-center gap-2 text-sm ${pkg.popular ? 'text-gray-200' : 'text-gray-300'}`}>
                    <span className={`material-symbols-outlined text-lg ${pkg.popular ? 'text-gold' : 'text-primary'}`}>
                      {pkg.popular ? 'star' : 'circle'}
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-lg font-bold transition-all ${
                  pkg.popular
                    ? 'bg-primary text-white hover:brightness-110'
                    : 'border border-primary text-primary hover:bg-primary hover:text-white'
                }`}
              >
                {pkg.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
