// Carrusel de imágenes para el banner principal
import React from "react";

const images = [
  "/assets/banner1.jpg",
  "/assets/banner2.jpg",
  "/assets/banner3.jpg"
];

const BannerCarousel = () => {
  // Para la primera versión, solo muestra la primera imagen
  return (
    <section id="inicio" className="w-full h-100 relative flex items-center justify-center bg-gray-100 mt-16">
      <img src={images[0]} alt="Banner MANAPUR" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Puertas Industriales MANAPUR</h1>
        <p className="text-lg md:text-xl text-white mb-6">Calidad, innovación y seguridad para tu empresa</p>
        <a href="#catalogo" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded shadow">Ver Catálogo</a>
      </div>
    </section>
  );
};

export default BannerCarousel;
