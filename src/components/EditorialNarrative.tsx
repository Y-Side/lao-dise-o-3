import silent_process from "@/assets/silent_process.jpg"
import selected_fabric from "@/assets/selected_fabric.jpg"
import selecting_garment from "@/assets/selecting_garment.jpg"
import { motion } from "framer-motion"
const EditorialNarrative = () => {
  const blocks = [
    {
      imgSrc: selecting_garment,
      imageAlign: "left" as const,
      text: "Cada prenda comienza con una conversación. No hay prisa, no hay fórmula.",
    },
    {
      imgSrc: selected_fabric,
      imageAlign: "right" as const,
      text: "Tejidos seleccionados con intención. Corte definido por el cuerpo, no por la tendencia.",
    },
    {
      imgSrc: silent_process,
      imageAlign: "left" as const,
      text: "Un proceso silencioso. Un resultado que habla.",
    },
  ];

  return (
    <section className="py-20 md:py-36" id="process">
      <div className="max-w-6xl mx-auto px-6">
        {blocks.map((block, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: block.imageAlign === "right" ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`flex flex-col ${
              block.imageAlign === "right" ? "md:flex-row-reverse" : "md:flex-row"
            } items-center gap-8 md:gap-16 mb-24 md:mb-40 last:mb-0`}
          >
            {/* Image placeholder */}
            <div className="w-full md:w-1/2">
              <img src={`${block.imgSrc}`} alt="" />
            </div>

            {/* Text */}
            <div className={`w-full md:w-1/2 ${block.imageAlign === "right" ? "md:text-right" : "md:text-left"} text-center`}>
              <p className="font-serif text-lg md:text-2xl lg:text-3xl font-light italic leading-relaxed text-foreground/80 max-w-sm mx-auto md:mx-0">
                {block.text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default EditorialNarrative;
