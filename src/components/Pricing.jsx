import React from "react";

const plans = [
  {
    name: "Profesional",
    price: "$79",
    period: "/mes",
    features: [
      "20 Usuarios",
      "50 GB Almacenamiento",
      "Soporte 24/7",
      "Actualizaciones Semanales",
      "Analytics Avanzado",
      "API Access"
    ],
    popular: true,
  },

  {
    name: "Empresarial",
    price: "$99",
    period: "/mes",
    features: [
      "Usuarios Ilimitados",
      "2 TB Almacenamiento",
      "Soporte Premium",
      "Actualizaciones Diarias",
      "Analytics + IA",
      "API Prioritario",
      "Manager Dedicado"
    ],
    popular: false,
  },

  {
    name: "Startup",
    price: "$15",
    period: "/mes",
    features: [
      "3 Usuarios",
      "20 GB Almacenamiento",
      "Soporte por Email"
    ],
    popular: false,
  }
];


export default function Pricing() {
  return (
    <section className="py-16 md:py-16 bg-gray-900 text-white">
      <div className="container mx-auto px-4 max-w-7xl">

        <h2 className="text-3xl font-bold mb-8 text-center">Planes</h2>

        {/* GRID AJUSTADA A 4 COLUMNAS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">

          {plans.map((plan, index) => (
            <div
              key={index}
              className={`p-6 rounded-xl border ${
                plan.popular
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white border-none shadow-xl"
                  : "bg-gray-800 border-gray-700"
              }`}
            >
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              <p className="text-4xl font-bold mt-4">
                {plan.price}
                <span className="text-lg font-normal">{plan.period}</span>
              </p>
              <ul className="mt-4 space-y-2">
                {plan.features.map((f, i) => (
                  <li key={i} className="text-gray-300">
                    • {f}
                  </li>
                ))}
              </ul>

              {plan.popular && (
                <span className="inline-block mt-4 bg-white text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                  Más Popular
                </span>
              )}

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
