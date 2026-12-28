"use client";
import { motion } from "motion/react"
import Sobre from "../../public/data/sobre.json";

export default function Home() {
  return (
    <div
      className="text-white p-5 m-2 flex gap-6 flex-col md:w-2/3">
      <h2 className="text-4xl lg:text-5xl font-extrabold gradientText inline-block w-fit">{Sobre.titulo}</h2>
      {Sobre.paragrafos.map((paragrafo) => (
        <p key={paragrafo} className="text-justify lg:text-lg">{paragrafo}</p>
      ))}
      <div>
        <h2 className="text-4xl lg:text-5xl font-extrabold gradientText inline">{Sobre.tituloConhecimentos}</h2>
        <h2 className="text-3xl font-extrabold">{Sobre.subtituloConhecimentos}</h2>
      </div>
      <div className="flex flex-wrap gap-3 md:w-2/3">
        {Sobre.tecnologias.map((tecnologia, index) => (
          <motion.div
            key={tecnologia}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: "spring",
              delay: index * 0.1,
              stiffness: 200,
              damping: 15,
            }}
          >
            <motion.div
              whileHover={{
                scale: 1.1,
                rotate: 3,
                color: "#ffffff",
                borderColor: "#ffffff",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="rounded-2xl border border-purple-600 bg-linear-to-r from-[#8800f780] to-transparent px-5 py-3 text-purple-300 shadow-2xl shadow-[#8800f780]"
            >
              {tecnologia}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
