
"use client";

import "./confirmar.css";
import { useState } from "react";

export default function Confirmar() {
  const [nombre, setNombre] = useState("");
  const [asistencia, setAsistencia] = useState("");
  const [alergias, setAlergias] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState("");

  async function enviarConfirmacion(e) {
    e.preventDefault();
    setError("");

    if (!nombre.trim() || !asistencia) {
      setError("Indica tu nombre y confirma si asistirás.");
      return;
    }

    setEnviando(true);

    try {
      const respuesta = await fetch("/api/confirmar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre,
          asistencia: asistencia === "si" ? "Sí" : "No",
          alergias,
          mensaje,
        }),
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok || !resultado.ok) {
        throw new Error(resultado.error || "No se pudo guardar la respuesta.");
      }

      setEnviado(true);
    } catch (err) {
      setError(err.message || "Ha ocurrido un error. Inténtalo de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  if (enviado) {
    return (
      <section className="confirmacion">
        <div className="lugar-header">
          <div className="linea-estadio"><span>✦</span></div>
          <h2>¡CONFIRMACIÓN RECIBIDA!</h2>
          <h3>GRACIAS POR ACOMPAÑARNOS</h3>
          <p className="nombre-lugar">
            Hemos recibido tu respuesta. ¡Tenemos muchas ganas de compartir
            este gran día contigo!
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="confirmacion">
      <form onSubmit={enviarConfirmacion}>
        <div className="lugar-header">
          <div className="linea-estadio"><span>✦</span></div>
          <h2>DATOS</h2>
          <h3>DE LA CONVOCATORIA</h3>
          <p className="nombre-lugar">
            Solo nos queda conocer algunos detalles para preparar el gran día.
          </p>
        </div>

        <div className="convocatoria-formulario">
          <span className="numero-bloque">01</span>
          <h4 className="titulo-bloque">IDENTIFICACIÓN</h4>
          <p className="descripcion-bloque">
            ¿Quién forma parte de esta convocatoria?
          </p>
          <input
            type="text"
            placeholder="Nombre y apellidos"
            className="campo-convocatoria"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>

        <div className="linea-dorada" />

        <div className="convocatoria-formulario">
          <span className="numero-bloque">02</span>
          <h4 className="titulo-bloque">ASISTENCIA</h4>
          <p className="descripcion-bloque">¿Contaremos contigo?</p>
          <div className="botones-asistencia">
            <button
              type="button"
              className={`boton-asistencia ${asistencia === "si" ? "activo" : ""}`}
              onClick={() => setAsistencia("si")}
            >
              Confirmo mi asistencia
            </button>
            <button
              type="button"
              className={`boton-asistencia ${asistencia === "no" ? "activo" : ""}`}
              onClick={() => setAsistencia("no")}
            >
              No podré asistir
            </button>
          </div>
        </div>

        <div className="linea-dorada" />

        <div className="convocatoria-formulario">
          <span className="numero-bloque">03</span>
          <h4 className="titulo-bloque">ALERGIAS E INTOLERANCIAS</h4>
          <p className="descripcion-bloque">
            ¿Hay alguna circunstancia que debamos conocer?
          </p>
          <p className="descripcion-secundaria">
            (Alergias, intolerancias, vegetariano, vegano, celiaquía...)
          </p>
          <textarea
            className="campo-textarea"
            rows={5}
            placeholder="Escribe aquí..."
            value={alergias}
            onChange={(e) => setAlergias(e.target.value)}
          />
        </div>

        <div className="linea-dorada" />

        <div className="convocatoria-formulario">
          <span className="numero-bloque">04</span>
          <h4 className="titulo-bloque">CHARLA MOTIVACIONAL</h4>
          <p className="descripcion-bloque">
            ¿Te gustaría dejarnos un mensaje para el Equipo D&N?
          </p>
          <p className="descripcion-secundaria">(Opcional)</p>
          <textarea
            className="campo-textarea"
            rows={5}
            placeholder="Déjanos unas palabras..."
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
          />
        </div>

        <div className="linea-dorada" />

        <div className="convocatoria-formulario">
          <span className="numero-bloque">05</span>
          <h4 className="titulo-bloque">ÚLTIMO TOQUE</h4>
          <p className="descripcion-bloque">
            Nuestro mayor regalo es poder compartir este día con vosotros.
          </p>
          <p className="descripcion-secundaria">
            Como algunos nos habéis preguntado, si queréis tener un detalle
            con nosotros, podéis hacerlo en mano el mismo día o, si lo preferís...
          </p>

          <div className="datos-regalo">
            <h5>TRANSFERENCIA BANCARIA</h5>
            <p className="titulo-iban">IBAN</p>
            <p className="iban">ES51 0128 8712 8401 0091 9361</p>
            <h5>BIZUM</h5>
            <div className="bizum-persona">
              <strong>Naiara Diez Hidalgo</strong>
              <span>692 036 277</span>
            </div>
            <div className="bizum-persona">
              <strong>David Díaz Bizarro</strong>
              <span>691 645 972</span>
            </div>
          </div>
        </div>

        {error && (
          <p className="mensaje-error" role="alert">{error}</p>
        )}

        <div className="zona-envio">
          <button
            type="submit"
            className="boton-enviar"
            disabled={enviando}
          >
            {enviando ? "ENVIANDO..." : "ENVIAR CONFIRMACIÓN"}
          </button>
        </div>
      </form>
    </section>
  );
}
