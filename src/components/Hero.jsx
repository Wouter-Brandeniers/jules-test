const Hero = () => {
  return (
    <section className="relative pt-24 min-h-screen flex items-center justify-center">
      <div className="max-w-[1200px] w-full px-4 md:px-10">
        <div className="@container">
          <div className="@[480px]:p-4">
            <div
              className="flex min-h-[600px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 rounded-xl items-center justify-center p-8 text-center"
              style={{
                backgroundImage: 'linear-gradient(rgba(31, 16, 34, 0.6) 0%, rgba(31, 16, 34, 0.9) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDOCgkwqTRWA4SCzavvaJiHeDtPcdAQegX4Qa2NDDABBRrb6Wj9iCA6bqzPI40ECsoEQzhsLD9OFbusJKo7D11ip2f1FwVl8SkBIRUfzaV3I-uFffWl3D7j03_-9EetUVEnOokvPYW72IjSpEgfsdp3OjadIWAiyG7e7aYehVArEGDJRYV9xeTAWHGGFJFvtpKg7Zk_d1xt94zzBuRwiS-PByFaf7tXeQigbqoR7RTPHV0sjm0laHZHyEo1xaJK0Ci9LL7zLgPmK1sW")'
              }}
              data-alt="A professional bartender shaking a vibrant purple cocktail with smoke"
            >
              <div className="flex flex-col gap-4 max-w-2xl">
                <span className="gold-text uppercase tracking-widest font-bold text-sm">Elevate Your Evenings</span>
                <h1 className="text-white text-5xl font-black leading-tight tracking-[-0.033em] md:text-7xl uppercase">
                  Master the Art of <span className="text-primary italic">Mixology</span>
                </h1>
                <h2 className="text-gray-300 text-base font-normal leading-relaxed md:text-xl">
                  Join our expert mixologists for an unforgettable cocktail crafting experience using premium spirits and exotic ingredients.
                </h2>
              </div>
              <div className="flex gap-4 flex-col sm:flex-row mt-4">
                <button className="flex min-w-[200px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-6 bg-primary text-white text-lg font-bold leading-normal hover:scale-105 transition-transform">
                  <span className="truncate">Book Your Bench</span>
                </button>
                <button className="flex min-w-[200px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-6 border-2 border-white/20 text-white text-lg font-bold leading-normal hover:bg-white/10 transition-all">
                  <span className="truncate">View Classes</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
