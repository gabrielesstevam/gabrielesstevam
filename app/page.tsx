"use client";
import { motion } from "motion/react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import Inicio from "../public/data/inicio.json";

export default function Home() {
  return (
    <>
      <div 
        className="text-white p-5 m-2 flex gap-5 flex-col lg:w-2/3"
      >
        <div className="text-4xl md:text-7xl font-extrabold">
          <h2 className="text-3xl gradientText inline-block md:text-5xl">{Inicio.nome}</h2>
          <h1>{Inicio.cargo} <br/> {Inicio.area} <span className="text-3xl md:text-5xl gradientText">{Inicio.nivel}</span></h1>
        </div>
        <p className="text-justify lg:w-2/3 lg:text-lg">{Inicio.apresentacao}</p>
        <motion.a
        initial={{ opacity: 1, scale:0 }}
        animate={{ opacity: 1, scale:1 }}
        whileHover={{ scale: 1.05 , borderColor:"#ffffff", color:"#ffffff"}}
        whileTap={{ scale: 1.1 }}
        transition={{ type:"spring" }}
        href={Inicio.curriculo.arquivo} download={Inicio.curriculo.nomeArquivo} className="bg-linear-to-r from-[#8800f780] to-transparent border border-purple-600 rounded-2xl p-3 text-center text-purple-300 flex items-center justify-center gap-3 shadow-lg/40 shadow-[#8800f7] lg:w-2/3">
          <FontAwesomeIcon className="text-xl" icon={faDownload} />
          {Inicio.curriculo.texto}
        </motion.a>
      </div>
    </>
  );
}

