const HeroSection = () => {
  return (
    <section className="pt-20">
      {/* Hero image placeholder */}
      <div className="w-full aspect-[16/9] md:aspect-[21/9] bg-lao-warm/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/5 to-foreground/10" />
      </div>

      {/* Headline */}
      <div className="flex flex-col items-center py-20 md:py-32 px-6">
        <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl italic font-light text-center leading-tight">
          Sastrería con intención.
        </h1>
        <p className="font-serif text-xl md:text-3xl lg:text-4xl font-light text-center mt-3 md:mt-4">
          Presencia a medida.
        </p>
        {/* Vertical accent line */}
        <div className="w-px h-12 md:h-16 bg-foreground/30 mt-12 md:mt-16" />
      </div>
    </section>
  );
};

export default HeroSection;
