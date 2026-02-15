const TextileHouses = () => {
  const houses = [
    "Loro Piana",
    "Dormeuil",
    "Scabal",
    "Holland & Sherry",
  ];

  return (
    <section className="py-16 md:py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-[10px] tracking-editorial uppercase text-muted-foreground mb-10 md:mb-14">
          Casas textiles asociadas
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 md:gap-x-16 gap-y-4">
          {houses.map((house) => (
            <span
              key={house}
              className="font-serif text-sm md:text-base text-muted-foreground/70 tracking-wide"
            >
              {house}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TextileHouses;
