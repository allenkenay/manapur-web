// Formulario de contacto funcional
import React, { useState } from "react";

const ContactForm = () => {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar el formulario (por ejemplo, a un endpoint o email)
    setSuccess(true);
    setForm({ nombre: "", email: "", mensaje: "" });
  };

  return (
    <section id="contacto" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Formulario */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Contacto</h2>
            <form onSubmit={handleSubmit} className="bg-white rounded shadow p-6 flex flex-col gap-4">
              <input
                type="text"
                name="nombre"
                placeholder="Nombre"
                value={form.nombre}
                onChange={handleChange}
                required
                className="border border-gray-300 rounded px-4 py-2"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
                className="border border-gray-300 rounded px-4 py-2"
              />
              <textarea
                name="mensaje"
                placeholder="Mensaje"
                value={form.mensaje}
                onChange={handleChange}
                required
                className="border border-gray-300 rounded px-4 py-2 h-32"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
              >
                Enviar
              </button>
              {success && <p className="text-green-600 mt-2">¡Mensaje enviado correctamente!</p>}
            </form>
          </div>
          {/* Mapa */}
          <div className="w-full h-full flex flex-col items-center justify-center">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Ubicación Casa Matriz Neltume</h3>
            <iframe
              title="Mapa Neltume"
              src="https://www.google.com/maps?q=Los+Raulies+s%2Fn,+Neltume,+Chile&output=embed"
              width="100%"
              height="320"
              style={{ border: 0, borderRadius: '0.75rem', minHeight: 240 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <p className="text-sm text-gray-500 mt-2">Los Raulies s/n, Neltume</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
