"use client";
// Sección de catálogo de puertas
import React, { useState } from "react";
 

// Si se desea galería en el futuro, aquí se puede agregar manualmente
import Swal from 'sweetalert2';
import { useRouter } from "next/navigation";
import { useCotizacion } from "../components/CotizacionContext";

export const doors = [
  {
    image: "/assets/1-1.jpg",
    name: "Puerta Futrono",
    description: "La puerta que redefine el concepto de elegancia y seguridad. Diseño moderno con detalles clásicos, fabricada en madera de pino natural. Durabilidad inigualable y funcionalidad avanzada.",
    medidas: {
      ancho: "60, 65, 70, 75, 80, 85 y 90 cm",
      altura: "200 cm",
      personalizadas: true,
    },
  },
  {
    image: "/assets/2-2.jpg",
    name: "Puerta Antil",
    description: "Obra maestra de carpintería en Pino Oregón, artesanal, resistente y versátil. Personaliza tu fachada con acabados y colores a elección. Resistente a la intemperie.",
    medidas: {
      ancho: "60, 65, 70, 75, 80, 85 y 90 cm",
      altura: "200 cm",
      personalizadas: true,
    },
  },
  {
    image: "/assets/3-3.jpg",
    name: "Puerta Ranco",
    description: "Puerta de diseño sobrio y elegante, ideal para ambientes modernos y clásicos.",
    medidas: {
      ancho: "60, 65, 70, 75, 80, 85 y 90 cm",
      altura: "200 cm",
      personalizadas: true,
    },
  },
  {
    image: "/assets/4-4.jpg",
    name: "Puerta Llanquihue",
    description: "Fusión de modernidad y simetría, con tres franjas vidriadas en diferentes alturas. Destaca por su carácter contemporáneo y funcional. Ideal para espacios con protagonismo de la luz natural.",
    medidas: {
      ancho: "60, 65, 70, 75, 80, 85 y 90 cm",
      altura: "200 cm",
      personalizadas: true
    }
  },
  {
    image: "/assets/5-5.jpg",
    name: "Puerta Patagonia",
    description: "Puerta simple, funcional y segura, con diseño elegante y materiales de alta calidad. Éxito de ventas por su versatilidad y fácil instalación. Acabados personalizables.",
    medidas: {
      ancho: "60, 65, 70, 75, 80, 85 y 90 cm",
      altura: "200 cm",
      personalizadas: true,
    },
      
  },
  {
    image: "/assets/6-6.jpg",
    name: "Puerta Arrayán",
    description: "Clásica, luminosa y atemporal. Diseño con múltiples secciones vidriadas que permite excelente entrada de luz natural. Fabricada en madera sólida, perfecta para interiores.",
    medidas: {
      ancho: "60, 65, 70, 75, 80, 85 y 90 cm",
      altura: "200 cm",
      personalizadas: true
    }
  },
  {
    image: "/assets/7-7.jpg",
    name: "Puerta Huilo-Huilo",
    description: "Puerta sólida, orientada tanto al exterior como al interior. Elegante y de gran durabilidad, diseñada originalmente para hoteles en la reserva Huilo-Huilo.",
    medidas: {
      ancho: "60, 65, 70, 75, 80, 85 y 90 cm",
      altura: "200 cm",
      personalizadas: true
    }
  },
  {
    image: "/assets/8-8.jpg",
    name: "Puerta Huilo",
    description: "Minimalismo con carácter natural. Diseño de líneas horizontales limpias que armonizan con las vetas de la madera. Robusta y contemporánea, ideal para accesos principales o ambientes modernos.",
    medidas: {
      ancho: "60, 65, 70, 75, 80, 85 y 90 cm",
      altura: "200 cm",
      personalizadas: true
    }
  },
  {
    image: "/assets/9-9.jpg",
    name: "Puerta Coñaripe",
    description: "Diseño contemporáneo y asimétrico con aberturas verticales que permiten el paso de luz y generan un juego visual elegante y moderno. Alternativa audaz para accesos principales o interiores vanguardistas.",
    medidas: {
      ancho: "60, 65, 70, 75, 80, 85 y 90 cm",
      altura: "200 cm",
      personalizadas: true
    }
  },
  {
    image: "/assets/10-10.jpg",
    name: "Puerta Licán",
    description: "Estilo rústico con carácter auténtico. Diseño tipo granero con refuerzos en forma de 'Z', ideal para interiores de estilo campestre, industrial o vintage.",
    medidas: {
      ancho: "60, 65, 70, 75, 80, 85 y 90 cm",
      altura: "200 cm",
      personalizadas: true
    }
  },
  {
    image: "/assets/11-11.jpg",
    name: "Puerta Pilmaiquén",
    description: "Puerta robusta y elegante, inspirada en la naturaleza del sur de Chile. Perfecta para quienes buscan un acceso principal con personalidad y distinción.",
    medidas: {
      ancho: "60, 65, 70, 75, 80, 85 y 90 cm",
      altura: "200 cm",
      personalizadas: true
    }
  },
];

const Catalog = () => {
  const [modalOpen, setModalOpen] = useState(false);
    const [modalGallery, setModalGallery] = useState<string[]>([]);
    const [modalIdx, setModalIdx] = useState(0);
  const [modalImg, setModalImg] = useState("");
  const [modalAlt, setModalAlt] = useState("");
  const [modalClosing, setModalClosing] = useState(false);

  interface DoorMedidas {
    ancho: string;
    altura: string;
    personalizadas: boolean;
  }

  interface Door {
    image: string;
    name: string;
    description: string;
    medidas: DoorMedidas;
  }

  const openModal = (img: string, alt: string) => {
    setModalImg(img);
    setModalAlt(alt);
    setModalOpen(true);
    setModalClosing(false);
  };
  const closeModal = () => {
    setModalClosing(true);
    setTimeout(() => {
      setModalOpen(false);
      setModalClosing(false);
    }, 300); // Duración igual a la animación
  };
  const { addItem } = useCotizacion();
  const [formIdx, setFormIdx] = useState<number|null>(null);
  const [form, setForm] = useState({ ancho: '', alto: '200', cantidad: 1, entrega: 'Retiro en fábrica', incluirMarco: false });
  const router = useRouter();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>) => {
    const { name, type, value } = e.target;
    let checked = false;
    if (type === 'checkbox') {
      checked = (e.target as HTMLInputElement).checked;
    }
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (type === 'number' ? (value === '' ? 1 : Number(value)) : value)
    }));
  };
  const handleAdd = (doorName: string) => {
    if (!form.ancho) {
      Swal.fire({
        icon: 'warning',
        title: 'Selecciona el ancho',
        text: 'Debes especificar la medida de ancho antes de agregar la puerta al carrito.',
        confirmButtonColor: '#c07136',
      });
      return;
    }
    addItem({ producto: doorName, ...form });
    setFormIdx(null);
    Swal.fire({
      position: 'top-end',
      icon: 'success',
      title: `Producto agregado al carrito de cotización`,
      showConfirmButton: true,
      confirmButtonText: 'Ver carrito',
      timer: 2000,
      toast: true,
      customClass: { popup: 'swal2-cart-popup' }
    }).then((result) => {
      if (result.isConfirmed) {
        router.push('/carrito');
      }
    });
  };
  return (
    <section id="catalogo" className="py-16 relative overflow-hidden" style={{ background: '#E89E66' }}>
      {/* Fondo con imagen y capa opaca */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img src="/assets/imagen-fondo-01.jpg" alt="Fondo catálogo" className="w-full h-full object-cover" style={{ opacity: 0.35 }} />
        <div className="absolute inset-0 bg-[#171717]" style={{ opacity: 0.7 }}></div>
      </div>
      {/* ...existing code... */}
      <div className="relative z-10 mx-auto px-2 max-w-full md:max-w-7xl">
        <h2 className="text-4xl font-extrabold text-white mb-8 text-center drop-shadow-lg">Catálogo de Puertas</h2>
        <p className="text-lg text-center text-white mb-6 max-w-2xl mx-auto font-medium">Las puertas son portales que conectan tu espacio con la naturaleza. Cada modelo está inspirado en la nobleza del bosque y la calidez de la madera, invitando a cuidar y respetar nuestro entorno.</p>
        <div className="flex flex-col items-center mb-10 gap-2">
          <span className="inline-block bg-white/80 text-gray-500 px-6 py-2 rounded-full font-semibold shadow border border-gray-200 text-sm">Por cada puerta, promovemos el uso responsable de la madera y la reforestación de nuestros bosques.</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {doors.map((door, idx) => (
            <div
              key={door.name + '-' + idx}
              className="bg-white rounded shadow p-4 flex flex-col items-center transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 hover:border hover:border-blue-400"
              style={{ minHeight: 580, height: 580 }}
            >
              <div className="w-40 h-40 mb-4 relative flex items-center justify-center">
              <img
                src={door.image}
                alt={door.name}
                className="w-full h-full object-contain rounded"
              />
              <button
                onClick={() => openModal(door.image, door.name)}
                className="absolute bottom-2 right-2 bg-[#E89E66] bg-opacity-90 rounded-full p-2 shadow hover:bg-[#d07e3c] transition-colors"
                aria-label="Ver imagen en grande"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="#fff" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
                </svg>
              </button>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2 text-center">{door.name}</h3>
              <p className="text-gray-600 mb-4 text-justify text-sm">{door.description}</p>
              <div className="mb-4 w-full">
              <h4 className="text-md font-semibold text-gray-700 mb-1">Medidas disponibles</h4>
              <ul className="text-gray-600 text-sm">
                <li><strong>Ancho:</strong> {door.medidas.ancho}</li>
                <li><strong>Altura estándar:</strong> {door.medidas.altura}</li>
                <li><strong>Medidas personalizadas:</strong> {door.medidas.personalizadas ? "Disponible bajo pedido" : "No disponible"}</li>
              </ul>
              </div>
              {formIdx === idx ? (
                <div className="w-full flex flex-col gap-2 mb-2">
                  <div className="flex gap-2">
                    <select name="ancho" value={form.ancho} onChange={handleChange} className="border rounded px-2 py-1 w-1/3" required>
                      <option value="">Ancho (cm)</option>
                      {[60, 65, 70, 75, 80, 85, 90].map((v) => (
                        <option key={v} value={v}>{v} cm</option>
                      ))}
                    </select>
                    <input type="text" name="alto" value={form.alto || '200'} readOnly className="border rounded px-2 py-1 w-1/3 bg-gray-100 text-gray-600" />
                    <input type="number" name="cantidad" placeholder="Cantidad" value={form.cantidad ?? 1} onChange={handleChange} className="border rounded px-2 py-1 w-1/3" min={1} required />
                  </div>
                  {/* El selector de entrega se elimina, solo se muestra en el formulario general */}
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      name="incluirMarco"
                      checked={form.incluirMarco}
                      onChange={handleChange}
                    />
                    Incluir marco (+ costo adicional)
                  </label>
                  <button onClick={() => handleAdd(door.name)} className="bg-[#c07136] hover:bg-[#a55a23] text-white font-semibold py-2 px-4 rounded">Agregar</button>
                  <button onClick={() => setFormIdx(null)} className="text-xs text-gray-500 underline">Cancelar</button>
                </div>
              ) : (
                <button onClick={() => setFormIdx(idx)} className="bg-[#E89E66] hover:bg-[#d07e3c] text-white font-semibold py-2 px-4 rounded">Agregar a cotización</button>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Modal de imagen */}
      {modalOpen && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 ${modalClosing ? 'animate-fadeOut' : 'animate-fadeIn'}`}
          onClick={closeModal}
        >
          <div
            className={`bg-white rounded-lg shadow-lg p-4 max-w-lg w-full relative ${modalClosing ? 'animate-modalOut' : 'animate-modalIn'}`}
            onClick={e => e.stopPropagation()}
          >
            <button onClick={closeModal} className="absolute top-2 right-2 text-gray-500 hover:text-blue-600 text-2xl font-bold">&times;</button>
            <img src={modalImg} alt={modalAlt} className="w-full h-auto object-contain rounded" />
            <div className="mt-2 text-center text-gray-700 font-semibold">{modalAlt}</div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Catalog;
