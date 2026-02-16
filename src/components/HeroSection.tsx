import heroImg from "@/assets/hero_img.jpg"
import { motion } from "framer-motion"

const HeroSection = () => {
  return (
    <section>
      {/* Hero image placeholder */}
      <div className="relative w-full h-[65vh] sm:h-[70vh] md:h-[100vh] overflow-hidden">
        <motion.img
          src={heroImg}
          alt="Bespoke tailoring"
          className="w-full h-full object-cover"
          style={{ objectPosition: "50% 38%" }}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/30" />
        <div className="absolute inset-0 bg-lao-dark/20" />
      </div>

      {/* Headline */}
      <motion.div
        className="flex flex-col items-center py-20 md:py-32 px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.25,
            },
          },
        }}
      >

        <motion.h1
          className="font-serif text-3xl md:text-5xl lg:text-6xl italic font-light text-center leading-tight"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Sastrería con intención.
        </motion.h1>

        <motion.p
          className="font-serif text-xl md:text-3xl lg:text-4xl font-light text-center mt-3 md:mt-4"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Hecho a medida. Servicio a domicilio. Oficio dominicano
        </motion.p>
        
        {/* Vertical accent line */}
        <motion.div
          className="w-px bg-foreground/30 mt-12 md:mt-16"
          variants={{
            hidden: { height: 0, opacity: 0 },
            visible: { height: 64, opacity: 1 },
          }}
          transition={{ duration: 0.8, delay: 0.6 }}
        />

      </motion.div>
    </section>
  );
};

export default HeroSection;
