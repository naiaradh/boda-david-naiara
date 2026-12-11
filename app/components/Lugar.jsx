"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import CuentaAtras from "./CuentaAtras";

export default function Lugar() {
  return (
    <section className="lugar">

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

        <h2>EL ESTADIO</h2>

        <h3>DEL GRAN PARTIDO</h3>

        <p className="nombre-lugar">
          Torre Sever
        </p>

      </motion.div>

      {/* FOTO */}

      <section className="escenario">

        <motion.div
          className="lugar-foto"
          initial={{ opacity: 0, scale: 1.03 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >

          <Image
            src="/images/torresever.jpg"
            alt="Torre Sever"
            width={1800}
            height={1200}
            className="imagen-lugar"
            priority
          />

          <div className="overlay-lugar">

            <div className="contador-container">

              <p className="titulo-contador">
                COMIENZA EL GRAN PARTIDO EN...
              </p>

              <CuentaAtras />

              <div className="direccion-lugar">

                <p className="direccion-linea">
                  Camí de Torre Sever
                </p>

                <p className="direccion-linea">
                  08187 · Santa Eulàlia de Ronçana · Barcelona
                </p>

                <a
                  href="https://maps.google.com/?q=Torre+Sever+Santa+Eul%C3%A0lia+de+Ron%C3%A7ana"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ver-ubicacion"
                >
                  <span>VER UBICACIÓN</span>
                  <span className="flecha-ubicacion">→</span>
                </a>

              </div>

            </div>

          </div>

        </motion.div>

      </section>

    </section>
  );
}