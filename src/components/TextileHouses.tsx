import reda from "@/assets/reda_logo.jpg"
import fredalia from "@/assets/fredalia_logo.jpg"
import drappers from "@/assets/drapers_logo.jpg"
import ermenegildo from "@/assets/ermenegildo_logo.jpg" 
import { motion } from "framer-motion"

const TextileHouses = () => {
  const sponsors = [
  { name: "Drappers", logo: drappers },
  { name: "Ermenegildo zegna", logo: ermenegildo },
  { name: "Fredalia", logo: fredalia },
  { name: "Reda", logo: reda },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    x: 40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

  return (
    <section className="py-16 md:py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-[16px] tracking-editorial uppercase text-muted-foreground mb-10 md:mb-14">
          Casas textiles asociadas
        </p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-x-10 md:gap-x-24 gap-y-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.4 }}
        >

          {sponsors.map((s) => (
              <motion.div
                key={s.name}
                variants={itemVariants}
                className={`flex items-center ${
                  s.name == "Drappers" || s.name == "Fredalia" ? "h-20 md:h-24" : "h-16 md:h-20"
                }`}
              >
                <img
                  src={s.logo}
                  alt={s.name}
                  className={`h-full w-auto object-contain brightness-0 opacity-50 ${
                    s.name === "Drappers" || s.name === "Fredalia" ? "scale-125" : ""
                  }`}
                />
              </motion.div>
            ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TextileHouses;
