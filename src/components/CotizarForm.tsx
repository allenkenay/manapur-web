"use client";
import React, { useState, useEffect } from "react";

interface CotizarFormProps {
  producto?: string;
}

const CotizarForm: React.FC<CotizarFormProps> = ({ producto }) => {
  // Leer producto de la URL si existe
  const getProductoFromHash = () => {
    if (typeof window === 'undefined') return '';
    const hash = window.location.hash;
    const match = hash.match(/producto=([^&]+)/);
    return match ? decodeURIComponent(match[1]) : '';
  };
  const [form, setForm] = useState({
    producto: producto || getProductoFromHash() || "",
    ancho: "",
    alto: "",
    cantidad: 1,
    entrega: "Retiro en fábrica",
    nombre: "",
    email: "",
    telefono: "",
    mensaje: "",
  });
  const [success, setSuccess] = useState(false);

  // Actualizar producto si cambia el hash
  useEffect(() => {
    const onHashChange = () => {
      setForm(f => ({ ...f, producto: producto || getProductoFromHash() || "" }));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [producto]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí puedes enviar el formulario por email, API, etc.
    setSuccess(true);
    setTimeout(() => setSuccess(false), 4000);
    setForm({ ...form, ancho: "", alto: "", cantidad: 1, nombre: "", email: "", telefono: "", mensaje: "" });
  };

  return (
    <section id="cotizar" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 max-w-lg">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Solicitar Cotización</h2>
        <form onSubmit={handleSubmit} className="bg-white rounded shadow p-6 flex flex-col gap-4">
          <div>
            <label className="block font-semibold mb-1">Producto a cotizar</label>
            <input
              type="text"
              name="producto"
              value={form.producto}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
              readOnly={!!producto}
            />
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block font-semibold mb-1">Ancho (cm)</label>
              <input
                type="number"
                name="ancho"
                value={form.ancho}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
                required
                min={40}
                max={200}
              />
            </div>
            <div className="flex-1">
              <label className="block font-semibold mb-1">Alto (cm)</label>
              <input
                type="number"
                name="alto"
                value={form.alto}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
                required
                min={100}
                max={300}
              />
            </div>
          </div>
          <div>
            <label className="block font-semibold mb-1">Cantidad</label>
            <input
              type="number"
              name="cantidad"
              value={form.cantidad}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
              min={1}
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Entrega</label>
            <select
              name="entrega"
              value={form.entrega}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            >
              <option>Retiro en fábrica</option>
              <option>Envío a domicilio</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold mb-1">Nombre</label>
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Teléfono</label>
            <input
              type="tel"
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Mensaje adicional</label>
            <textarea
              name="mensaje"
              value={form.mensaje}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              rows={3}
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded font-bold text-white"
            style={{background:'#c07136'}}
          >
            Enviar Cotización
          </button>
          {success && <p className="text-green-600 mt-2">¡Cotización enviada correctamente!</p>}
        </form>
      </div>
    </section>
  );
};

export default CotizarForm;
