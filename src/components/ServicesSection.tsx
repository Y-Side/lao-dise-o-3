const ServicesSection = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        {/* Service titles */}
        <div className="border-t border-foreground/20">
          <div className="py-10 md:py-14 text-center">
            <span className="font-serif text-3xl md:text-5xl lg:text-6xl italic font-light">
              Bespoke
            </span>
          </div>
        </div>
        <div className="border-t border-foreground/20">
          <div className="py-10 md:py-14 text-center">
            <span className="font-serif text-3xl md:text-5xl lg:text-6xl italic font-light">
              Made-to-Measure
            </span>
          </div>
        </div>
        <div className="border-t border-foreground/20" />
      </div>

      {/* Fabric image with overlaid quote */}
      <div className="mt-20 md:mt-32 relative">
        <div className="w-full aspect-[21/9] bg-lao-warm/15 relative">
          <div className="absolute inset-0 flex items-center justify-center px-6">
            <p className="font-serif text-lg md:text-2xl lg:text-3xl italic font-light text-foreground/60 text-center max-w-2xl">
              "El verdadero lujo es el que no necesita explicación."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
