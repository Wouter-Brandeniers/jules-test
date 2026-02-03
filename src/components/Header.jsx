import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative flex w-full flex-col">
      <div className="layout-container flex flex-col">
        <div className="px-4 md:px-40 flex justify-center py-5 fixed top-0 w-full z-50 bg-background-dark/80 backdrop-blur-md border-b border-[#422348]">
          <div className="layout-content-container flex flex-col max-w-[1200px] flex-1">
            <header className="flex items-center justify-between whitespace-nowrap px-4 md:px-10 py-3">
              <div className="flex items-center gap-4 text-white">
                <div className="size-6 text-primary">
                  <span className="material-symbols-outlined text-3xl">local_bar</span>
                </div>
                <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] uppercase italic">Mixology Masterclass</h2>
              </div>

              {/* Desktop Nav */}
              <div className="hidden md:flex flex-1 justify-end gap-8">
                <div className="flex items-center gap-9">
                  <a className="text-white hover:text-primary transition-colors text-sm font-medium leading-normal" href="#about">About</a>
                  <a className="text-white hover:text-primary transition-colors text-sm font-medium leading-normal" href="#packages">Packages</a>
                  <a className="text-white hover:text-primary transition-colors text-sm font-medium leading-normal" href="#gallery">Gallery</a>
                  <a className="text-white hover:text-primary transition-colors text-sm font-medium leading-normal" href="#reviews">Reviews</a>
                </div>
                <button className="flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-all">
                  <span className="truncate">Book Now</span>
                </button>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden flex items-center">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="text-white p-2"
                >
                  <span className="material-symbols-outlined text-3xl">
                    {isMenuOpen ? 'close' : 'menu'}
                  </span>
                </button>
              </div>
            </header>

            {/* Mobile Nav */}
            {isMenuOpen && (
              <div className="md:hidden bg-background-dark/95 absolute top-full left-0 w-full border-b border-[#422348] flex flex-col items-center py-8 gap-6 animate-in fade-in slide-in-from-top-4 duration-300">
                <a className="text-white hover:text-primary transition-colors text-lg font-medium" href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
                <a className="text-white hover:text-primary transition-colors text-lg font-medium" href="#packages" onClick={() => setIsMenuOpen(false)}>Packages</a>
                <a className="text-white hover:text-primary transition-colors text-lg font-medium" href="#gallery" onClick={() => setIsMenuOpen(false)}>Gallery</a>
                <a className="text-white hover:text-primary transition-colors text-lg font-medium" href="#reviews" onClick={() => setIsMenuOpen(false)}>Reviews</a>
                <button className="flex min-w-[150px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-all">
                  <span className="truncate">Book Now</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
