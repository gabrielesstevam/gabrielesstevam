"use client";
import Experiencia from "../../public/data/experiencia.json";

export default function Home() {
  return (
    <>
      <div className="flex justify-center items-center h-160 mx-5 text-center">
        <h1
          className="text-white text-4xl md:text-6xl lg:text-8xl font-extrabold gradientText p-2 lg:w-2/3"
        >{Experiencia.mensagem}</h1>
      </div>
    </>
  );
}
