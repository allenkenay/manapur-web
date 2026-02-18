"use client";
import Swal from 'sweetalert2';
import React, { useState, useEffect } from "react";
import { useCotizacion } from "./CotizacionContext";
import { useRouter } from "next/navigation";

const CotizarFinalForm: React.FC = () => {
  const { items, clear } = useCotizacion();
  const router = useRouter();
  const [form, setForm] = useState({
    tipo: "persona",
    rut: "",
    nombre: "",
    razonSocial: "",
    email: "",
    telefono: "",
    entrega: "Retiro en fábrica",
    ubicacion: "",
    mensaje: ""
  });
  const [showUbicacion, setShowUbicacion] = useState(false);
  const [success, setSuccess] = useState(false);
  // Nunca retornar null directamente, solo renderizar null en el JSX
  function formatRutInput(raw: string) {
    // Elimina todo lo que no sea número o k/K
    let clean = raw.replace(/[^\dkK]/g, "");
    // Si hay más de 1 dígito, separa el dígito verificador
    let rut = clean.slice(0, -1);
    let dv = clean.slice(-1);
    // Formatea el rut con puntos
    let formatted = "";
    while (rut.length > 3) {
      formatted = "." + rut.slice(-3) + formatted;
      rut = rut.slice(0, -3);
    }
    if (rut) formatted = rut + formatted;
    if (formatted) formatted += "-" + dv;
    else formatted = dv;
    return formatted.toUpperCase();
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === "rut") {
      setForm((prev) => ({ ...prev, rut: formatRutInput(value) }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
    if (name === "entrega") setShowUbicacion(value === "Envío a domicilio");
  };

  // Validación simple de RUT chileno (formato xx.xxx.xxx-x)
  function validarRut(rut: string) {
    return /^\d{1,2}\.\d{3}\.\d{3}-[\dkK]$/.test(rut);
  }
  const [error, setError] = useState<string|null>(null);
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    // Validar RUT
    if (!validarRut(form.rut)) {
      setError("El RUT ingresado no es válido. Formato: xx.xxx.xxx-x");
      return;
    }
    if (form.tipo === "empresa" && (!form.razonSocial || !form.nombre)) {
      setError("Debes ingresar razón social y nombre de contacto para empresa.");
      return;
    }
    if (form.tipo === "persona" && !form.nombre) {
      setError("Debes ingresar el nombre de la persona.");
      return;
    }
    const confirm = await Swal.fire({
      title: '¿Enviar Solicitud?',
      text: '¿Deseas enviar tu solicitud de cotización?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#c07136',
      cancelButtonColor: '#aaa',
      confirmButtonText: 'Sí, enviar',
      cancelButtonText: 'Cancelar',
    });
    if (!confirm.isConfirmed) return;
    setLoading(true);
    try {
      const res = await fetch("https://api.manapur.cl/api/cotizacion/send-cotizacion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, items }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "No se pudo enviar la cotización");
        console.error("Error al enviar la cotización:", data?.error || "Unknown error");
        return;
      }
      if (data?.success) {
        Swal.fire({
          icon: 'success',
          title: '¡Solicitud enviada!',
          text: 'Tu solicitud de cotización ha sido recibida. Pronto te contactaremos para construir tu cotización.',
          confirmButtonColor: '#c07136',
        });
        setSuccess(true);
        clear();
        setForm({
          tipo: "persona",
          rut: "",
          nombre: "",
          razonSocial: "",
          email: "",
          telefono: "",
          entrega: "Retiro en fábrica",
          ubicacion: "",
          mensaje: ""
        });
        setTimeout(() => {
          setSuccess(false);
          router.push("/");
        }, 5000);
      } else {
        setError(data?.error || "No se pudo enviar la cotización");
      }
    } catch (err: any) {
      console.error("Error al enviar la cotización:", err);
      setError("Error al enviar la cotización. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      {items.length === 0 ? null : (
        <section className="max-w-2xl mx-auto my-8 bg-white rounded shadow p-6">
          <h2 className="text-2xl font-bold mb-4">Solicitar Cotización</h2>
          <div className="mb-4">
            <h3 className="font-semibold mb-2">Productos a cotizar:</h3>
            <ul className="text-sm">
              {items.map((item, idx) => (
                <li key={idx} className="mb-1">
                  {item.producto} | {item.ancho}x{item.alto} cm | Cantidad: {item.cantidad} |
                  {item.incluirMarco ? (
                    <span className="text-green-700 font-semibold"> Incluye marco</span>
                  ) : (
                    <span className="text-gray-500"> Sin marco</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <label className="font-semibold">¿Quién solicita la cotización?</label>
            <select name="tipo" value={form.tipo} onChange={handleChange} className="border rounded px-3 py-2" required>
              <option value="persona">Persona natural</option>
              <option value="empresa">Empresa</option>
            </select>
            <input type="text" name="rut" placeholder="RUT (xx.xxx.xxx-x)" value={form.rut} onChange={handleChange} className="border rounded px-3 py-2" required />
            {form.tipo === "empresa" ? (
              <>
                <input type="text" name="razonSocial" placeholder="Razón social" value={form.razonSocial} onChange={handleChange} className="border rounded px-3 py-2" required />
                <input type="text" name="nombre" placeholder="Nombre de contacto" value={form.nombre} onChange={handleChange} className="border rounded px-3 py-2" required />
              </>
            ) : (
              <input type="text" name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} className="border rounded px-3 py-2" required />
            )}
           
            <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} className="border rounded px-3 py-2" required />
            <input type="tel" name="telefono" placeholder="Teléfono" value={form.telefono} onChange={handleChange} className="border rounded px-3 py-2" required />
            <select name="entrega" value={form.entrega} onChange={handleChange} className="border rounded px-3 py-2" required>
              <option value="Retiro en fábrica">Retiro en fábrica</option>
              <option value="Envío a domicilio">Envío a domicilio</option>
            </select>
            {showUbicacion && (
              <input type="text" name="ubicacion" placeholder="Ubicación GPS o dirección" value={form.ubicacion} onChange={handleChange} className="border rounded px-3 py-2" />
            )}
            {form.entrega === "Envío a domicilio" && (
              <div className="text-xs text-gray-600 bg-yellow-100 rounded p-2">
                El valor de envío a domicilio será calculado y enviado junto con la cotización una vez revisada la solicitud.
              </div>
            )}
            <textarea name="mensaje" placeholder="Mensaje adicional" value={form.mensaje} onChange={handleChange} className="border rounded px-3 py-2" rows={3} />
            <button type="submit" className="w-full py-3 rounded font-bold text-white disabled:opacity-60" style={{background:'#c07136'}} disabled={loading}>
              {loading ? 'Enviando...' : 'Enviar Cotización'}
            </button>
            {success && <p className="text-green-600 mt-2">¡Cotización enviada correctamente!</p>}
            {error && <p className="text-red-600 mt-2">{error}</p>}
          </form>
        </section>
      )}
    </>
  );
};

export default CotizarFinalForm;
