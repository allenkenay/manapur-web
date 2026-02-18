"use client";
// Componente Navbar para MANAPUR
import React, { useState } from "react";
import { useCotizacion } from "./CotizacionContext";
import { FaShoppingCart } from 'react-icons/fa';
import { useRouter } from "next/navigation";
import Link from "next/link";

const menuItems = [
  { label: "Inicio", href: "/" },
  { label: "Catálogo", href: "/#catalogo" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Contacto", href: "/#contacto" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const { items } = useCotizacion();
  const total = items.reduce((sum, item) => sum + (Number(item.cantidad) || 0), 0);
  const router = useRouter();
  const handleCartClick = () => {
    router.push("/carrito");
  };
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        {/* Logo */}
        <div className="flex items-center gap-2 w-full justify-between">
          <div className="flex items-center gap-2">
            <Link href="/">
              <img src="/assets/logo.png" alt="MANAPUR Logo" className="h-10 w-auto cursor-pointer" />
            </Link>
          </div>
          {/* Desktop menu */}
          <ul className="hidden md:flex gap-8 font-medium text-gray-700 items-center">
            {menuItems.map((item) => (
              <li key={item.label}>
                  <Link href={item.href} className="hover:text-[#c07136] transition-colors duration-200 relative group">
                    <span className="relative z-10">
                      {item.label}
                    </span>
                    <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#c07136] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"></span>
                  </Link>
              </li>
            ))}
            <li>
              <button
                onClick={handleCartClick}
                title="Ver carrito de cotización"
                className="relative flex items-center justify-center bg-white rounded-full p-2 border border-gray-200 hover:shadow"
                style={{ marginLeft: 8 }}
              >
                <FaShoppingCart size={22} color="#c07136" />
                {total > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    background: '#22c55e',
                    color: 'white',
                    borderRadius: '50%',
                    width: 18,
                    height: 18,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 11,
                    fontWeight: 'bold',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.15)'
                  }}>{total}</span>
                )}
              </button>
            </li>
          </ul>
          {/* Mobile: carrito + hamburguesa */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={handleCartClick}
              title="Ver carrito de cotización"
              className="relative flex items-center justify-center bg-white rounded-full p-2 border border-gray-200 hover:shadow"
            >
              <FaShoppingCart size={22} color="#c07136" />
              {total > 0 && (
                <span style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  background: '#22c55e',
                  color: 'white',
                  borderRadius: '50%',
                  width: 18,
                  height: 18,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 11,
                  fontWeight: 'bold',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.15)'
                }}>{total}</span>
              )}
            </button>
            <button
              className="flex items-center justify-center p-2 rounded focus:outline-none"
              onClick={() => setOpen(!open)}
              aria-label="Abrir menú"
            >
              <svg
                className="w-7 h-7 text-gray-800"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {open ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {open && (
        <ul className="md:hidden bg-white shadow-lg flex flex-col gap-4 px-6 py-4 items-center">
          {menuItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="block text-gray-700 font-medium hover:text-[#c07136] transition-colors duration-200 relative group"
                onClick={() => setOpen(false)}
              >
                <span className="relative z-10">
                  {item.label}
                </span>
                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#c07136] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"></span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
