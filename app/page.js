import Image from "next/image";
import Historia from "./components/Historia";
import GranDia from "./components/GranDia";
import Lugar from "./components/Lugar";
import Informacion from "./components/Informacion";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <Image
          src="/images/portada.jpg"
          alt="David y Naiara"
          fill
          priority
          style={{
            objectFit: "cover",
            zIndex: -1,
          }}
        />

        <div className="overlay">
          <p className="intro">
            La cosa se pone seria...
          </p>

          <h1>David y Naiara</h1>

          <h2>20 · Noviembre · 2027</h2>

          <p className="frase">
             El partido de nuestra vida está a punto de comenzar.
            <br />
            ¿Nos acompañas?
          </p>

          <div className="flecha">↓</div>
        </div>
      </section>

<Historia />

<GranDia />

<Lugar />

<Informacion />

    </main>
  );
}