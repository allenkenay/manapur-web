// Página de condiciones de entrega, recepción y devoluciones
import React from "react";

const CondicionesPage = () => (
  <section className="max-w-3xl mx-auto py-16 px-4">
    <h1 className="text-3xl font-bold text-[#c07136] mb-8">Condiciones de Entrega, Recepción y Devoluciones</h1>
    <h2 className="text-xl font-semibold text-gray-800 mb-4">Entrega</h2>
    <p className="mb-4 text-gray-700 text-justify">
      La entrega de productos se realiza en la dirección acordada con el cliente, en la fecha y horario previamente coordinados. El despacho puede ser realizado por transporte propio o externo, según destino y volumen del pedido. Todos los productos son embalados y protegidos para garantizar su integridad durante el traslado.
    </p>
    <h2 className="text-xl font-semibold text-gray-800 mb-4">Recepción</h2>
    <p className="mb-4 text-gray-700 text-justify">
      Al momento de la recepción, el cliente debe revisar el estado físico de los productos y firmar la conformidad de entrega. Si detecta daños, faltantes o diferencias respecto a la cotización, debe dejar constancia inmediata en la guía de despacho y notificar a la empresa dentro de las 24 horas siguientes.
    </p>
    <h2 className="text-xl font-semibold text-gray-800 mb-4">Devoluciones</h2>
    <p className="mb-4 text-gray-700 text-justify">
      Las devoluciones solo se aceptan en caso de productos con defectos de fabricación comprobables o errores atribuibles a la empresa. No se aceptan devoluciones por daños ocasionados por mal uso, instalación incorrecta o manipulación posterior a la entrega. Para solicitar una devolución, el cliente debe contactarnos dentro de los 5 días hábiles posteriores a la recepción, adjuntando evidencia fotográfica y detalles del caso.
    </p>
    <h2 className="text-xl font-semibold text-gray-800 mb-4">Procedimiento</h2>
    <ul className="list-disc ml-6 text-gray-700 mb-4 text-justify">
      <li>Revisar el producto al recibirlo y dejar constancia de cualquier observación.</li>
      <li>Contactar a la empresa en caso de problemas, adjuntando fotos y descripción.</li>
      <li>La empresa evaluará el caso y, si corresponde, coordinará el retiro, reposición o devolución del dinero.</li>
      <li>No se aceptan devoluciones de productos personalizados o hechos a medida, salvo fallas de fabricación.</li>
    </ul>
    <p className="text-gray-600 text-sm mt-8">Para más información o consultas, contáctanos a través de nuestros canales oficiales.</p>
  </section>
);

export default CondicionesPage;
