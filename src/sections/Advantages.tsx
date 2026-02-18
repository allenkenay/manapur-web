// Sección de ventajas competitivas
import React, { useState } from "react";

const advantages = [
  {
    title: "Calidad Certificada",
    description: "Trabajamos con madera que cumple rigurosamente con procesos de selección, secado controlado y verificación de estándares técnicos, garantizando estabilidad estructural, resistencia y durabilidad en cada puerta."
  },
  {
    title: "Innovación",
    description: "Nuestra innovación nace del conocimiento profundo de la madera y de la experiencia del artesano que entiende su comportamiento, su resistencia y su carácter."
  },
  {
    title: "Atención Personalizada",
    description: "Asesoría y soporte técnico para cada cliente, desde el diseño hasta la instalación."
  },
  {
    title: "Entrega Rápida",
    description: "Logística eficiente para cumplir plazos y garantizar satisfacción."
  }
];

const Advantages = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState("");
  const handleOpenModal = (content: string) => {
    setModalContent(content);
    setModalOpen(true);
  };
  const handleCloseModal = () => setModalOpen(false);
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Ventajas Competitivas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((adv, idx) => (
            <div
              key={idx}
              className="group bg-linear-to-br from-[#f7e7d4] to-[#e6e6e6] rounded-xl shadow-lg p-8 flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl relative overflow-hidden"
              style={{ minHeight: 240 }}
            >
              <div className="absolute -top-8 right-0 opacity-10 text-8xl pointer-events-none select-none group-hover:opacity-20 transition-opacity duration-300">
                {String.fromCodePoint(0x1F44D + idx)}
              </div>
              <h3 className="text-2xl font-bold text-[#c07136] mb-3 drop-shadow-sm group-hover:text-[#a55a23] transition-colors duration-300">{adv.title}</h3>
              <p className="text-gray-700 text-md leading-relaxed">{adv.description}</p>
              {idx === 0 && (
                <button
                  className="mt-4 px-4 py-2 bg-[#c07136] text-white rounded shadow hover:bg-[#a55a23] transition-colors duration-200"
                  onClick={() => handleOpenModal(`
                    <strong>Calidad Certificada</strong><br/><br/>
                    Trabajamos con madera que cumple rigurosamente con procesos de selección, secado controlado y verificación de estándares técnicos, garantizando estabilidad estructural, resistencia y durabilidad en cada puerta.<br/><br/>
                    Nuestra materia prima pasa por protocolos de:<br/>
                    <ul style='text-align:left; margin: 0 0 1em 1em; padding-left: 1em;'>
                      <li>✔️ Secado controlado (natural y/o en cámara según requerimiento)</li>
                      <li>✔️ Control de humedad según estándares recomendados para uso interior o exterior</li>
                      <li>✔️ Inspección de vetas, nudos y estabilidad dimensional</li>
                      <li>✔️ Selección estructural según uso final del producto</li>
                    </ul>
                    Además, nuestros procesos de fabricación se desarrollan bajo criterios técnicos alineados con normativas vigentes en Chile, asegurando calidad, trazabilidad y cumplimiento en cada etapa productiva.<br/><br/>
                    Cada puerta es sometida a revisión final antes de su despacho, garantizando un producto que cumple con estándares de fabricación y exigencias del mercado actual.<br/><br/>
                  `)}
                >Ver detalle</button>
              )}
              {idx === 1 && (
                <button
                  className="mt-4 px-4 py-2 bg-[#c07136] text-white rounded shadow hover:bg-[#a55a23] transition-colors duration-200"
                  onClick={() => handleOpenModal(`
                    <strong>Innovación</strong><br/><br/>
                    Nuestra innovación nace del conocimiento profundo de la madera y de la experiencia del artesano que entiende su comportamiento, su resistencia y su carácter.<br/><br/>
                    No creemos en la producción impersonal.<br/>
                    Creemos en la técnica precisa, en el ensamblado correcto y en el respeto por los procesos tradicionales que garantizan durabilidad y estabilidad.<br/><br/>
                    Combinamos oficio y diseño contemporáneo, adaptándonos a las nuevas tendencias de la construcción y arquitectura, para ofrecer puertas que integran estilo, funcionalidad y resistencia.<br/><br/>
                    Innovamos desde el criterio, la experiencia y la evolución constante de nuestros modelos, respondiendo a las necesidades reales del mercado actual.
                  `)}
                >Ver detalle</button>
              )}
              {idx === 2 && (
                <button
                  className="mt-4 px-4 py-2 bg-[#c07136] text-white rounded shadow hover:bg-[#a55a23] transition-colors duration-200"
                  onClick={() => handleOpenModal(`
                    <strong>Atención Personalizada</strong><br/><br/>
                    Creemos que una buena puerta no solo debe fabricarse correctamente, también debe instalarse y mantenerse de forma adecuada para asegurar su durabilidad.<br/><br/>
                    Por eso orientamos a cada cliente en el uso correcto del producto, diferenciando aplicaciones para interior y exterior, condiciones climáticas, niveles de exposición a humedad y cuidados necesarios según el tipo de madera.<br/><br/>
                    Entregamos recomendaciones claras sobre:<br/>
                    <ul style='text-align:left; margin: 0 0 1em 1em; padding-left: 1em;'>
                      <li>Uso adecuado según ubicación</li>
                      <li>Sellado y protección</li>
                      <li>Mantención periódica</li>
                      <li>Instalación correcta</li>
                      <li>Conservación en el tiempo</li>
                    </ul>
                    Nuestro compromiso no termina con la entrega. Buscamos que cada puerta conserve su calidad, estabilidad y estética durante años.<br/><br/>
                    Porque la durabilidad también depende del buen uso y del conocimiento.
                  `)}
                >Ver detalle</button>
              )}
              {idx === 3 && (
                <button
                  className="mt-4 px-4 py-2 bg-[#c07136] text-white rounded shadow hover:bg-[#a55a23] transition-colors duration-200"
                  onClick={() => handleOpenModal(`
                    <strong>Entrega y Logística</strong><br/><br/>
                    Entendemos que en cada proyecto los tiempos son fundamentales.<br/><br/>
                    Por eso organizamos nuestra producción y despacho con planificación y responsabilidad, cumpliendo los plazos acordados según volumen y disponibilidad.<br/><br/>
                    Contamos con logística coordinada para entregas en Neltume, la Región de Los Ríos y otras zonas según requerimiento, utilizando medios de transporte adecuados para garantizar que cada puerta llegue en óptimas condiciones.<br/><br/>
                    Nuestras entregas consideran:<br/>
                    <ul style='text-align:left; margin: 0 0 1em 1em; padding-left: 1em;'>
                      <li>Protección y embalaje adecuado</li>
                      <li>Coordinación previa de despacho</li>
                      <li>Transporte propio o externo según destino</li>
                      <li>Información clara sobre plazos estimados</li>
                    </ul>
                    Invitamos a nuestros clientes a conocer nuestras condiciones de entrega, recepción y devoluciones, donde se detallan responsabilidades, revisiones al momento de recibir el producto y procedimientos ante eventuales observaciones.<br/><br/>
                    La satisfacción comienza con una fabricación responsable y se completa con una entrega segura.
                  `)}
                >Ver detalle</button>
              )}
              <div className="mt-4 w-12 h-1 bg-linear-to-r from-[#c07136] to-[#e89e66] rounded-full group-hover:w-20 transition-all duration-300"></div>
            </div>
          ))}
        </div>
        {/* Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" onClick={handleCloseModal}>
            <div 
              className="bg-white rounded-lg shadow-lg max-w-lg w-full relative animate-fadeIn flex flex-col"
              style={{ maxHeight: '90vh', minHeight: '200px' }}
              onClick={e => e.stopPropagation()}
            >
              <button className="absolute top-2 right-2 text-gray-400 hover:text-red-500 text-2xl font-bold z-10" onClick={handleCloseModal}>&times;</button>
              <div 
                className="text-gray-800 text-sm leading-relaxed p-8 overflow-y-auto text-justify"
                style={{ maxHeight: '70vh' }}
                dangerouslySetInnerHTML={{ __html: modalContent }} 
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Advantages;
