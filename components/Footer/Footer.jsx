"use client";
import { motion } from "motion/react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faCopyright } from "@fortawesome/free-regular-svg-icons";
import Contato from "../../public/data/contato.json";
import Site from "../../public/data/site.json";

const icons = {
    github: faGithub,
    linkedin: faLinkedin,
    email: faEnvelope,
};

export default function Footer() {
  
  return (
    <footer className="text-white flex justify-between mx-5 p-2 mt-10">
        <div className="flex gap-5 text-lg">
            {Contato.contatos.map((contato) => (
                <motion.a
                key={contato.tipo}
                whileHover={{ scale:1.5 }}
                href={contato.url}
                target={contato.tipo === "email" ? undefined : "_blank"}
                rel={contato.tipo === "email" ? undefined : "noopener noreferrer"}
                aria-label={contato.nome}>
                    <FontAwesomeIcon icon={icons[contato.tipo]}/>
                </motion.a>
            ))}
        </div>
        <div className="flex gap-5">
            <motion.p
            whileHover={{ textShadow: "1px 1px 30px #ffffff" }} 
            className="flex gap-2 items-center text-sm md:text-xs">
                <FontAwesomeIcon icon={faCopyright}/>
                {Site.rodape.direitosAutorais}
            </motion.p>
        </div>
    </footer>
  );
}