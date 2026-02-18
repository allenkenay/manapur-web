"use client";
import React, { createContext, useContext, useState } from "react";

export interface CotizacionItem {
  producto: string;
  ancho: string;
  alto: string;
  cantidad: number;
  entrega: string;
  incluirMarco: boolean;
}

interface CotizacionContextType {
  items: CotizacionItem[];
  addItem: (item: CotizacionItem) => void;
  removeItem: (index: number) => void;
  clear: () => void;
}

const CotizacionContext = createContext<CotizacionContextType | undefined>(undefined);

export const useCotizacion = () => {
  const ctx = useContext(CotizacionContext);
  if (!ctx) throw new Error("useCotizacion debe usarse dentro de CotizacionProvider");
  return ctx;
};

export const CotizacionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CotizacionItem[]>([]);
  const addItem = (item: CotizacionItem) => setItems(prev => [...prev, item]);
  const removeItem = (index: number) => setItems(prev => prev.filter((_, i) => i !== index));
  const clear = () => setItems([]);
  return (
    <CotizacionContext.Provider value={{ items, addItem, removeItem, clear }}>
      {children}
    </CotizacionContext.Provider>
  );
};
