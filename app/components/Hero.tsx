'use client';

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Hero Image Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1920&h=1080&fit=crop"
          alt="Happy dog being walked in a park"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-bg/90 via-dark-bg/70 to-dark-bg/90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white drop-shadow-lg">
            Home & Garden Care Exchange
          </h1>
          <p className="text-2xl sm:text-3xl text-white/90 max-w-3xl mx-auto font-light">
            Professional dogsitting and garden maintenance in exchange for accommodation
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button
              onClick={() => scrollToSection('#about')}
              className="px-10 py-4 bg-accent-primary hover:bg-accent-hover text-white rounded-full font-semibold text-lg shadow-2xl hover:shadow-accent-primary/50 transition-all duration-300 hover:scale-105"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('#contact')}
              className="px-10 py-4 bg-white text-dark-bg rounded-full font-semibold text-lg shadow-2xl hover:bg-gray-100 transition-all duration-300 hover:scale-105"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
