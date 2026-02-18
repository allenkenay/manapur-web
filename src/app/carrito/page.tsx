"use client";
import { useCotizacion, CotizacionItem } from "../../components/CotizacionContext";
import { doors } from "../../sections/Catalog";
import Link from "next/link";
import React from "react";

const CarritoPage = () => {
  const { items, removeItem } = useCotizacion();
  const total = items.reduce((sum: number, item: CotizacionItem) => sum + (Number(item.cantidad) || 0), 0);

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-6">Carrito de Cotización</h1>
      {items.length === 0 ? (
        <p className="text-gray-500">No hay productos en el carrito.</p>
      ) : (
        <div className="space-y-4">
          {items.map((item: CotizacionItem, idx: number) => {
            // Buscar imagen del producto
            const door = doors.find(d => d.name === item.producto);
            return (
              <div key={idx} className="flex items-center justify-between bg-white rounded shadow p-4">
                <div className="flex items-center gap-4">
                  {door && (
                    <img src={door.image} alt={item.producto} className="w-16 h-16 object-cover rounded" />
                  )}
                  <div>
                    <div className="font-semibold">{item.producto}</div>
                    <div className="text-sm text-gray-500">Cantidad: {item.cantidad}</div>
                    <div className="text-xs text-gray-400">{item.ancho || '-'} x {item.alto || '-'} cm | Entrega: {item.entrega}</div>
                    <div className="text-xs mt-1">
                      <span className={item.incluirMarco ? "text-green-700 font-semibold" : "text-gray-500"}>
                        {item.incluirMarco ? "Incluye marco (con costo adicional)" : "Sin marco"}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  className="text-red-500 hover:text-red-700 font-bold"
                  onClick={() => removeItem(idx)}
                >
                  Quitar
                </button>
              </div>
            );
          })}
          <div className="flex flex-col items-end gap-4 mt-4">
            <div className="font-bold text-lg">
              Total productos: <span className="text-green-600">{total}</span>
            </div>
            <Link
              href="/cotizar"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded shadow disabled:opacity-50"
              style={{ pointerEvents: items.length === 0 ? 'none' : undefined, opacity: items.length === 0 ? 0.5 : 1 }}
            >
              Pasar al formulario de cotización
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default CarritoPage;
