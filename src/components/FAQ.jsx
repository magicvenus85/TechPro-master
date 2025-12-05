import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqs = [
  { q: "¿Qué incluye el plan Startup?", a: "Incluye 20 GB y 3 usuarios." },
  { q: "¿Puedo cancelar cuando quiera?", a: "Sí, no hay contrato." },
  { q: "¿Ofrecen soporte técnico?", a: "Sí, soporte por email." },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="max-w-3xl mx-auto py-10">
      <h2 className="text-3xl font-bold mb-6">Preguntas Frecuentes</h2>

      {faqs.map((item, index) => (
        <div
          key={index}
          className="border-b py-4 cursor-pointer"
          onClick={() => setActiveIndex(index === activeIndex ? null : index)}
        >
          {/* Pregunta */}
          <div className="flex justify-between items-center">
            <p className="font-semibold">{item.q}</p>
            {activeIndex === index ? (
              <FaChevronUp />
            ) : (
              <FaChevronDown />
            )}
          </div>

          {/* Respuesta */}
          <div
            className={`overflow-hidden transition-all duration-300 ${
              activeIndex === index ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <p className="text-gray-600 mt-2">{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
