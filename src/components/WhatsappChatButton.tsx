"use client";
import React, { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

const WhatsappChatButton = () => {
  const [open, setOpen] = useState(false);
  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const telefono = "+56968095923";
  const handleSend = () => {
    if (!nombre.trim() || !mensaje.trim()) {
      setError("Por favor, ingresa tu nombre y mensaje.");
      return;
    }
    setError("");
    const texto = encodeURIComponent(`Hola, soy ${nombre}. ${mensaje}`);
    window.open(`https://wa.me/${telefono}?text=${texto}`, "_blank");
    setOpen(false);
    setNombre("");
    setMensaje("");
  };
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg flex items-center justify-center p-4 animate-bounce"
        title="Chatea con nosotros por WhatsApp"
      >
        <FaWhatsapp size={28} />
      </button>
      {open && (
        <div className="fixed inset-0 z-999 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg p-6 w-80 relative">
            <button onClick={() => setOpen(false)} className="absolute top-2 right-3 text-gray-400 hover:text-red-500 text-xl font-bold">&times;</button>
            <h2 className="text-lg font-bold mb-2 text-green-700 flex items-center gap-2"><FaWhatsapp /> WhatsApp Manapur</h2>
            <input
              type="text"
              placeholder="Tu nombre"
              value={nombre}
              onChange={e => setNombre(e.target.value)}
              className="border rounded px-3 py-2 w-full mb-2"
              autoFocus
            />
            <textarea
              placeholder="¿En qué te podemos ayudar?"
              value={mensaje}
              onChange={e => setMensaje(e.target.value)}
              className="border rounded px-3 py-2 w-full mb-2"
              rows={3}
            />
            {error && <div className="text-red-500 text-xs mb-2">{error}</div>}
            <button
              onClick={handleSend}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded mt-1"
            >
              Enviar a WhatsApp
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default WhatsappChatButton;