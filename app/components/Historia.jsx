"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Historia() {
  return (
    <section className="historia">

      {/* CABECERA */}

   <motion.div
  className="lugar-header"
  initial={{ opacity: 0, y: -40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>

        <div className="linea-estadio">
          <span>✦</span>
        </div>

        <h2>NUESTRA</h2>

        <h3>HISTORIA</h3>

        <p className="nombre-lugar">
          Todo empezó donde menos lo esperábamos...
        </p>

      </motion.div>

      <div className="historia-grid">

        <motion.div
          className="historia-foto"
          initial={{ opacity: 0, x: -120 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 1.6,
            ease: "easeOut",
          }}
        >
          <Image src="/images/historia.jpg"
          alt="David y Naiara"
          width={500}
          height={700}
/>
        </motion.div>

        <div className="historia-texto">

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: 1.2,
              delay: 0.2,
              ease: "easeOut",
            }}
          >
            <p>
              <strong>
                ¿Quién diría que encontraría al amor de mi vida en un campo de fútbol?
              </strong>
            </p>

            <p>
              <strong>
                Tan solo bastó una semana para quedar... y descubrir que el
                partido más importante de nuestras vidas acababa de empezar.
              </strong>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{
              duration: 1.2,
              delay: 0.35,
              ease: "easeOut",
            }}
          >
            <p>
              Entre risas, viajes, sueños y muchísimos recuerdos,
              hemos construido una historia que hoy nos trae hasta aquí.
            </p>

            <p>
              <strong>
                Con la misma ilusión del primer día, hoy nos encontramos
                dando el paso más especial de nuestra historia.
              </strong>
            </p>

            <p>
              Y queremos celebrarlo rodeados de las personas que más queremos.
            </p>

          </motion.div>

        </div>

      </div>

    </section>
  );
}