const EditorialNarrative = () => {
  const blocks = [
    {
      imageAlign: "left" as const,
      text: "Cada prenda comienza con una conversación. No hay prisa, no hay fórmula.",
    },
    {
      imageAlign: "right" as const,
      text: "Tejidos seleccionados con intención. Corte definido por el cuerpo, no por la tendencia.",
    },
    {
      imageAlign: "left" as const,
      text: "Un proceso silencioso. Un resultado que habla.",
    },
  ];

  return (
    <section className="py-20 md:py-36">
      <div className="max-w-6xl mx-auto px-6">
        {blocks.map((block, i) => (
          <div
            key={i}
            className={`flex flex-col ${
              block.imageAlign === "right" ? "md:flex-row-reverse" : "md:flex-row"
            } items-center gap-8 md:gap-16 mb-24 md:mb-40 last:mb-0`}
          >
            {/* Image placeholder */}
            <div className="w-full md:w-1/2">
              <div className="aspect-[4/5] bg-lao-warm/15 w-full max-w-md mx-auto" />
            </div>

            {/* Text */}
            <div className={`w-full md:w-1/2 ${block.imageAlign === "right" ? "md:text-right" : "md:text-left"} text-center`}>
              <p className="font-serif text-lg md:text-2xl lg:text-3xl font-light italic leading-relaxed text-foreground/80 max-w-sm mx-auto md:mx-0">
                {block.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EditorialNarrative;
