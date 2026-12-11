"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Informacion() {
  return (
    <section className="informacion">

      {/* CABECERA */}

      <motion.div
        className="lugar-header"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >

        <div className="linea-estadio">
          <span>✦</span>
        </div>

        <h2>DATOS</h2>

        <h3>PRÁCTICOS</h3>

      </motion.div>

      <div className="informacion-contenido">

        <div className="bloque-info">

          <h4>DRESS CODE</h4>

          <p>
            El blanco será exclusivo de la novia.
          </p>

          <p>
            Queremos que os sintáis elegantes, pero con total libertad para disfrutar de un día inolvidable.
          </p>

          <p>
            <strong>Recomendación:</strong> Calzado cómodo para disfrutar de la fiesta hasta el pitido final.
          </p>

        </div>

        <div className="linea-dorada"></div>

        <div className="bloque-info">

          <h4>NIÑOS</h4>

          <p>
            Aunque adoramos a los más pequeños, queremos que esta celebración sea solo para adultos.
          </p>

        </div>

        <div className="linea-dorada"></div>

        <div className="bloque-info">

          <h4>INTOLERANCIAS</h4>

          <p>
            Si tienes alguna alergia, intolerancia o necesidad alimentaria, indícanoslo al confirmar tu asistencia.
          </p>

        </div>

        <div className="linea-dorada"></div>

        <div className="bloque-info">

          <h4>UN DETALLE</h4>

          <p>
            Vuestra presencia será siempre el mejor regalo.
          </p>

          <p>
            Si aun así queréis tener un detalle con nosotros, encontraréis toda la información al confirmar vuestra asistencia.
          </p>

        </div>

        <div className="bloque-info confirmar">
  <Link href="/confirmar" className="boton-confirmar">
    RESERVA TU ASIENTO
  </Link>
</div>

      </div>

    </section>
  );
}