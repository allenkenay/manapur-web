"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
// Mapa dinámico para evitar problemas de SSR
const Map = dynamic(() => import("./OpenStreetMap"), { ssr: false });

interface FormData {
  nombre: string;
  telefono: string;
  email: string;
  mensaje: string;
}

const initialState: FormData = {
  nombre: "",
  telefono: "",
  email: "",
  mensaje: "",
};

const validateEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const validatePhone = (phone: string) => {
  return /^\+?[0-9\s-]{7,15}$/.test(phone);
};

const ContactForm: React.FC = () => {
  const [form, setForm] = useState<FormData>(initialState);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const validate = () => {
    const newErrors: Partial<FormData> = {};
    if (!form.nombre.trim()) newErrors.nombre = "Nombre requerido";
    if (!form.telefono.trim() || !validatePhone(form.telefono)) newErrors.telefono = "Teléfono inválido";
    if (!form.email.trim() || !validateEmail(form.email)) newErrors.email = "Email inválido";
    if (!form.mensaje.trim()) newErrors.mensaje = "Mensaje requerido";
    return newErrors;
  };

  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setLoading(true);
    setApiError(null);
    try {
      const res = await fetch("https://api.manapur.cl/api/mail/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: form.nombre,
          email: form.email,
          telefono: form.telefono,
          mensaje: form.mensaje,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSuccess(true);
        setForm(initialState);
        setErrors({});
        setApiError(null);
      } else if (res.status === 400) {
        setApiError(data.error || "Faltan campos requeridos");
      } else if (res.status === 500) {
        setApiError(data.error ? `${data.error}: ${data.details}` : "Error enviando correo");
      } else {
        setApiError("Error desconocido. Intenta nuevamente.");
      }
    } catch (err: any) {
      setApiError("Error de conexión. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contacto" className="py-16 bg-gray-50">
      <div className="w-full max-w-5xl mx-auto px-0">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 px-6">Contacto</h2>
        <p className="text-gray-700 text-md mb-8 text-center">¿Tienes dudas, necesitas una cotización o quieres saber más sobre nuestros productos? Completa el formulario y te responderemos a la brevedad.</p>
        <div className="flex flex-col md:flex-row gap-8 items-center w-full">
          <div className="md:w-1/2 w-full mb-6 md:mb-0 flex flex-col items-center gap-4">
            <img src="/assets/imagen-contacto.jpg" alt="Contáctanos" className="rounded-lg shadow-md w-full object-cover max-h-105" />
            <div className="w-full" style={{ minHeight: 220, borderRadius: '0.5rem', overflow: 'hidden' }}>
              <Map />
            </div>
          </div>
        
          <form onSubmit={handleSubmit} className="bg-white rounded shadow p-6 flex flex-col gap-4 md:w-1/2 w-full">
            
          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            value={form.nombre}
            onChange={handleChange}
            required
            className={`border rounded px-4 py-2 ${errors.nombre ? "border-red-500" : "border-gray-300"}`}
          />
          {errors.nombre && <span className="text-red-500 text-sm">{errors.nombre}</span>}

          <input
            type="text"
            name="telefono"
            placeholder="Teléfono"
            value={form.telefono}
            onChange={handleChange}
            required
            className={`border rounded px-4 py-2 ${errors.telefono ? "border-red-500" : "border-gray-300"}`}
          />
          {errors.telefono && <span className="text-red-500 text-sm">{errors.telefono}</span>}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className={`border rounded px-4 py-2 ${errors.email ? "border-red-500" : "border-gray-300"}`}
          />
          {errors.email && <span className="text-red-500 text-sm">{errors.email}</span>}

          <textarea
            name="mensaje"
            placeholder="Mensaje"
            value={form.mensaje}
            onChange={handleChange}
            required
            className={`border rounded px-4 py-2 h-32 ${errors.mensaje ? "border-red-500" : "border-gray-300"}`}
          />
          {errors.mensaje && <span className="text-red-500 text-sm">{errors.mensaje}</span>}

          <button
            type="submit"
            className="text-white font-semibold py-2 px-4 rounded disabled:opacity-60"
            style={{ background: '#c07136' }}
            disabled={loading}
          >
            {loading ? "Enviando..." : "Enviar"}
          </button>
          {success && <p className="text-green-600 mt-2">¡Mensaje enviado correctamente!</p>}
          {apiError && <p className="text-red-600 mt-2">{apiError}</p>}
        </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
