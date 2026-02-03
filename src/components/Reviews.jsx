const Reviews = () => {
  return (
    <section className="py-20 bg-primary/5" id="reviews">
      <div className="max-w-[960px] mx-auto px-4">
        <div className="flex flex-col items-center text-center gap-8">
          <span className="material-symbols-outlined text-6xl text-gold">format_quote</span>
          <div className="overflow-hidden w-full">
            <div className="flex flex-col gap-6">
              <p className="text-2xl md:text-3xl font-medium leading-relaxed italic">
                "The most engaging evening I've had in years. Not only did I learn how to make a perfect Old Fashioned, but the atmosphere felt like a secret club. Highly recommend for any group outing!"
              </p>
              <div className="flex flex-col items-center gap-2">
                <div className="flex gap-1 text-gold">
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                  <span className="material-symbols-outlined fill-1">star</span>
                </div>
                <p className="font-bold text-lg uppercase tracking-wider">Sarah J.</p>
                <p className="text-sm text-gray-500">Advanced Workshop Attendee</p>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="p-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="p-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
