
"use client";

import { motion } from "framer-motion";

export default function GranDia() {
  const eventos = [
    {
      hora: "12:30",
      titulo: "El calentamiento",
      subtitulo: "Recepción del novio",
      texto: "Los primeros abrazos, los nervios y la emoción empiezan a sentirse.",
      lado: "izquierda",
    },
    {
      hora: "13:00",
      titulo: "El pitido inicial",
      subtitulo: "Ceremonia",
      texto: 'El momento de decir "Sí, quiero" y comenzar oficialmente nuestra nueva etapa.',
      lado: "derecha",
    },
    {
      hora: "13:30",
      titulo: "Pausa de hidratación",
      subtitulo: "Cóctel",
      texto: "Brindemos, compartamos risas y disfrutemos de este momento con todos vosotros.",
      lado: "izquierda",
    },
    {
      hora: "15:30",
      titulo: "La segunda parte",
      subtitulo: "Banquete",
      texto: "Después del gran partido... toca recuperar fuerzas alrededor de la mesa.",
      lado: "derecha",
    },
    {
      hora: "17:30",
      titulo: "La prórroga",
      subtitulo: "Fiesta",
      texto: "Ahora empieza la verdadera celebración. Música, baile y muchas sorpresas.",
      lado: "izquierda",
    },
    {
      hora: "19:30",
      titulo: "El pitido final",
      subtitulo: "Fin de fiesta",
      texto: "Se cierra el marcador de un día inolvidable. Gracias por formar parte de nuestra historia.",
      lado: "derecha",
    },
  ];

  return (
    <section className="timeline">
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

        <h2>EL PARTIDO</h2>
        <h3>DE NUESTRAS VIDAS</h3>

        <p className="nombre-lugar">
          Coge asiento... el encuentro está a punto de comenzar.
        </p>
      </motion.div>

      <div className="timeline-contenedor">
        <div className="timeline-centro"></div>

        {eventos.map((evento, index) => (
          <motion.div
            key={index}
            className={`timeline-item ${evento.lado}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
          >
            <div className="timeline-contenido">
              <span className="hora">{evento.hora}</span>

              <div className="tarjeta">
                <h3>{evento.titulo}</h3>
                <h4>{evento.subtitulo}</h4>
                <div className="mini-linea"></div>
                <p>{evento.texto}</p>
              </div>
            </div>

            <div className="timeline-punto"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
