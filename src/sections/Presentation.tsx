// Sección de presentación de la empresa
import React from "react";

const Presentation = () => {
  return (
    <section id="nosotros" className="py-16 bg-white">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/2 w-full mb-8 md:mb-0">
          <img 
            src="/assets/imagen-fondo-01.jpg" 
            alt="Bosque de Neltume, madera y naturaleza" 
            className="rounded-lg shadow-lg w-full object-cover max-h-96" 
          />
        </div>
        <div className="md:w-1/2 w-full">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Nuestra Historia, Nuestra Madera</h2>
          <p className="text-lg text-gray-700 mb-4">
            En el corazón de Neltume, donde los bosques se levantan firmes y la lluvia da carácter a la tierra, nace nuestra vocación: transformar la madera en puertas que abren historias.
          </p>
          <p className="text-md text-gray-600 mb-2">
            Somos una fábrica de puertas en la Región de Los Ríos, con más de diez años de experiencia acompañando proyectos personales, constructoras, empresas y distribuidores que buscan algo más que un producto: buscan confianza.
          </p>
          <p className="text-md text-gray-600 mb-2">
            Aquí la madera no es solo materia prima.<br/>
            Es origen.<br/>
            Es identidad.<br/>
            Es compromiso.
          </p>
          <p className="text-md text-gray-600">
            Cada puerta que fabricamos lleva el sello del sur:<br/>
            resistencia al tiempo, nobleza en su estructura y diseño pensado para durar.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Presentation;
