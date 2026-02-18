// Footer con datos legales y redes sociales
import React from "react";
import { FaWhatsapp, FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import WhatsappChatButton from "./WhatsappChatButton";

const Footer = () => {
  return (
    <>
      <footer className="text-white py-8 mt-16" style={{ background: '#29292a' }}>
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Datos de contacto y dirección */}
        <div>
          <span className="font-bold text-lg block mb-1">Casa Matriz Neltume</span>
          <p className="text-sm text-gray-300 mb-1">Los Raulies s/n, Neltume</p>
          <a href="https://maps.app.goo.gl/VzYSNJC4CGFGprM28" target="_blank" rel="noopener noreferrer" className="text-blue-300 text-sm underline hover:text-blue-400 mb-2 inline-block">Ver Mapa</a>
          <div className="mt-2">
            <span className="block font-semibold text-gray-200">Horario</span>
            <span className="block text-sm text-gray-300">Lunes a Viernes</span>
            <span className="block text-sm text-gray-300">08:00am – 12:00pm</span>
            <span className="block text-sm text-gray-300">13:30pm – 18:30pm</span>
          </div>
        </div>
        {/* Correo y teléfono */}
        <div>
          <span className="block font-semibold text-gray-200 mb-1">Contacto</span>
          <span className="block text-sm text-gray-300">Correo</span>
          <a href="mailto:contacto@manapur.cl" className="text-blue-300 text-sm underline hover:text-blue-400">contacto@manapur.cl</a>
          <span className="block text-sm text-gray-300 mt-2">Teléfono</span>
          <a href="tel:+56968095923" className="text-blue-300 text-sm underline hover:text-blue-400">+56 9 6809 5923</a>
        </div>
        {/* Redes y legal */}
        <div className="flex flex-col items-start md:items-end gap-2">
          <span className="font-bold text-lg">manapur.cl &copy; 2026</span>
          <p className="text-sm text-gray-400">Todos los derechos reservados.</p>
          <a href="/condiciones" className="text-xs text-blue-300 underline hover:text-blue-400 mb-1">Condiciones de entrega y devoluciones</a>
          <div className="flex gap-4 mt-2">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 text-2xl" aria-label="Facebook">
              <FaFacebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 text-2xl" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 text-2xl" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>
      </footer>
      <WhatsappChatButton />
    </>
  );
};

export default Footer;
