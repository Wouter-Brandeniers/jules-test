const Footer = () => {
  return (
    <footer className="py-12 bg-background-dark border-t border-white/5">
      <div className="max-w-[1200px] mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-4 text-white mb-8">
          <div className="size-6 text-primary">
            <span className="material-symbols-outlined text-3xl">local_bar</span>
          </div>
          <h2 className="text-white text-lg font-bold leading-tight uppercase italic">Mixology Masterclass</h2>
        </div>
        <p className="text-gray-500 text-sm">© 2024 Mixology Masterclass. All rights reserved. Please drink responsibly.</p>
      </div>
    </footer>
  );
};

export default Footer;
