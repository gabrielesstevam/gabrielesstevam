"use client";
import { motion } from "motion/react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import Contato from "../../public/data/contato.json";

const icons = {
  linkedin: faLinkedin,
  github: faGithub,
  email: faEnvelope,
};

export default function Home() {
  return (
    <div className="text-white p-5 m-2 flex gap-5 flex-col">
      <h2 className="text-4xl lg:text-5xl font-extrabold gradientText inline-block w-fit">{Contato.titulo}</h2>
      <div className="flex flex-col gap-3 lg:flex-row">
        {Contato.contatos.map((contato, index) => (
          <motion.div
            key={contato.tipo}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: "spring",
              delay: index * 0.15,
              stiffness: 200,
              damping: 30,
            }}
          >
            <motion.a
              whileHover={{
                color: "#ffffff",
                borderColor: "#ffffff",
                scale: 1.05,
                rotate: 1,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              href={contato.url}
              target={contato.tipo === "email" ? undefined : "_blank"}
              rel={contato.tipo === "email" ? undefined : "noopener noreferrer"}
              className="p-4 flex items-center gap-5 shadow-2xl shadow-[#8800f746] bg-linear-to-r from-[#8800f746] to-transparent border border-purple-500 rounded-2xl text-purple-300 lg:px-8"
            >
              <FontAwesomeIcon className="text-2xl" icon={icons[contato.tipo as keyof typeof icons]} />
              {contato.nome}
            </motion.a>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
