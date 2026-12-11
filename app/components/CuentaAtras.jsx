
"use client";

import { useEffect, useState } from "react";

export default function CuentaAtras() {
  const calcularTiempo = () => {
    const destino = new Date("2027-11-20T12:00:00").getTime();
    const ahora = Date.now();
    const diferencia = destino - ahora;

    if (diferencia <= 0) {
      return { dias: 0, horas: 0, minutos: 0, segundos: 0 };
    }

    return {
      dias: Math.floor(diferencia / (1000 * 60 * 60 * 24)),
      horas: Math.floor((diferencia / (1000 * 60 * 60)) % 24),
      minutos: Math.floor((diferencia / (1000 * 60)) % 60),
      segundos: Math.floor((diferencia / 1000) % 60),
    };
  };

  const [tiempo, setTiempo] = useState({
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
  });

  useEffect(() => {
    const actualizar = () => {
      setTiempo(calcularTiempo());
    };

    actualizar();

    const intervalo = setInterval(actualizar, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="contador-cajas">
      <div className="caja-tiempo">
        <span key={tiempo.dias} className="numero-animado">
          {tiempo.dias}
        </span>
        <small>DÍAS</small>
      </div>

      <div className="caja-tiempo">
        <span key={tiempo.horas} className="numero-animado">
          {String(tiempo.horas).padStart(2, "0")}
        </span>
        <small>HORAS</small>
      </div>

      <div className="caja-tiempo">
        <span key={tiempo.minutos} className="numero-animado">
          {String(tiempo.minutos).padStart(2, "0")}
        </span>
        <small>MIN.</small>
      </div>

      <div className="caja-tiempo">
        <span key={tiempo.segundos} className="numero-animado">
          {String(tiempo.segundos).padStart(2, "0")}
        </span>
        <small>SEG.</small>
      </div>
    </div>
  );
}

