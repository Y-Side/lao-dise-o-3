import { motion } from "framer-motion"
import phraseImg from "@/assets/phraseImg.jpg"

const ServicesSection = () => {

  const services = [
    {service: "Bespoke", description: "Prendas creadas desde cero, partiendo de una conversación y un patrón único para cada cliente."},
    {service: "Made-To-Measure", description: "Sastrería precisa a partir de moldes base, ajustados al cuerpo y al estilo personal."},
    {service: "private fitting", description: "Atención privada y personalizada, donde cada ajuste se hace con tiempo y criterio."},
    {service: "Shirts Atelier", description: "Camisas hechas a medida, con énfasis en tela, proporción y comodidad real."},
    {service: "Trunk Shows", description: "Experiencias privadas con selecciones exclusivas de telas y visitas especiales."}

  ]
  

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};


  return (
    <section className="py-20 md:py-32" id="services">
        {/* Service titles */}
        <p className="text-[15px] tracking-editorial uppercase text-muted-foreground mb-10 text-center">
          Servicios
        </p>
        {services.map((s) => (
          <div key={s.service} className="border-t border-foreground/20">
            <motion.div 
              variants={ itemVariants }
              initial="hidden"
              viewport={{ once: false, amount: 0.4 }}
              whileInView={"visible"}
              className="py-10 md:py-14 text-center"
            >
              <span className="font-serif text-3xl md:text-5xl lg:text-4xl italic font-light">
                {s.service}
              </span>
              <p className="mt-3 text-sm text-foreground/50 max-w-xs mx-auto">
                {s.description}
              </p>
            </motion.div>
          </div>  
        ))}

        <div className="border-t border-foreground/20" />

      {/* Fabric image with overlaid quote */}
      <div className="mt-20 md:mt-32 relative">
        <div className="w-full aspect-[21/9] bg-lao-warm/15 relative">
          
          {/*Imagen*/}
          <img 
            src={phraseImg}
            alt="" 
            className="absolute inset-0 h-full w-full object-center"
          />

          {/*Overlay*/}
          <div className="absolute inset-0 bg-lao-dark/40"/>
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/40"/>
          
          {/*Texto*/}
          <div className="absolute inset-0  flex items-center justify-center px-6">
            <p className="font-serif text-lg md:text-2xl lg:text-3xl italic font-light text-lao-gold/60 text-center max-w-2xl">
              "La prenda se nota, <br />pero el servicio se siente."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
