"use client";
import React from "react";
import { useCotizacion } from "./CotizacionContext";

const CotizacionCarrito: React.FC<{ onSolicitar: () => void }> = ({ onSolicitar }) => {
  const { items, removeItem, clear } = useCotizacion();
  return (
    <>
      {items.length === 0 ? null : (
        <section className="max-w-2xl mx-auto my-8 bg-white rounded shadow p-6">
          <h2 className="text-2xl font-bold mb-4">Carrito de Cotización</h2>
          <ul className="mb-4">
            {items.map((item, idx) => (
              <li key={idx} className="flex justify-between items-center border-b py-2">
                <div>
                  <span className="font-semibold">{item.producto}</span> | {item.ancho}x{item.alto} cm | Cantidad: {item.cantidad} | {item.entrega}
                </div>
                <button onClick={() => removeItem(idx)} className="text-xs text-red-500 underline ml-2">Eliminar</button>
              </li>
            ))}
          </ul>
          <div className="flex gap-2">
            <button onClick={onSolicitar} className="bg-[#c07136] hover:bg-[#a55a23] text-white font-semibold py-2 px-4 rounded">Solicitar cotización</button>
            <button onClick={clear} className="text-xs text-gray-500 underline">Vaciar carrito</button>
          </div>
        </section>
      )}
    </>
  );
};

export default CotizacionCarrito;
