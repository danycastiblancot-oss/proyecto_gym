import { useEffect, useState } from "react";
import MaquinasPanel from "./components/MaquinasPanel";
import { listarEquipos } from "./services/maquinasService";
import "./index.css";

const HERO_IMG =
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80";

const ZONAS = [
  {
    id: "fuerza",
    nombre: "Fuerza y Peso Libre",
    subtitulo: "Racks, barras olímpicas y estaciones guiadas",
    filtro: "Fuerza",
    foto: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "cardio",
    nombre: "Cardio y Resistencia",
    subtitulo: "Caminadoras, elípticas y bicicletas indoor",
    filtro: "Cardio",
    foto: "https://images.unsplash.com/photo-1571902943202-507ec263e3e0?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "funcional",
    nombre: "Funcional y Acondicionamiento",
    subtitulo: "Circuitos metabólicos, core y movilidad",
    filtro: "Funcional",
    foto: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=80",
  },
];

const PLANES = [
  {
    nombre: "Pase Diario",
    detalle: "Acceso por jornada a zonas de entrenamiento y piso libre.",
    destacado: false,
  },
  {
    nombre: "Plan Mensual",
    detalle: "Acceso ilimitado en horario de operación y seguimiento de rutina.",
    destacado: true,
  },
  {
    nombre: "Plan Trimestral",
    detalle: "Continuidad de 90 días con evaluación periódica de objetivos.",
    destacado: false,
  },
];

export default function App() {
  const [seccion, setSeccion] = useState("inicio");
  const [totalEquipos, setTotalEquipos] = useState(0);
  const [categoriaInicial, setCategoriaInicial] = useState("todas");

  useEffect(() => {
    let activo = true;
    listarEquipos()
      .then((data) => {
        if (!activo) return;
        const lista = Array.isArray(data) ? data : data.results ?? [];
        setTotalEquipos(lista.length);
      })
      .catch(() => {});
    return () => {
      activo = false;
    };
  }, []);

  function abrirMaquinas(filtro = "todas") {
    setCategoriaInicial(filtro);
    setSeccion("maquinas");
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 pt-4 pb-24 sm:px-6 lg:px-8 lg:pb-12">
        <header className="sticky top-3 z-30 mb-6 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-900/85 px-5 py-3.5 backdrop-blur-md">
          <div>
            <h1 className="text-lg font-black tracking-tight text-white sm:text-xl">
              APEX<span className="text-lime-400">GYM</span>
            </h1>
            <p className="text-xs text-slate-400">
              Centro de entrenamiento y control operativo
            </p>
          </div>

          <nav className="hidden items-center gap-1.5 md:flex" aria-label="Principal">
            {[
              { id: "inicio", label: "Inicio" },
              { id: "zonas", label: "Zonas" },
              { id: "maquinas", label: "Máquinas" },
              { id: "ejercicios", label: "Ejercicios" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  item.id === "maquinas"
                    ? abrirMaquinas("todas")
                    : setSeccion(item.id)
                }
                className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  seccion === item.id
                    ? "bg-lime-400 font-bold text-slate-950"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </header>

        <main className="space-y-8">
          {seccion === "inicio" && (
            <>
              <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900">
                <img
                  src={HERO_IMG}
                  alt="Sala principal de entrenamiento con máquinas y pesas"
                  className="h-80 w-full object-cover object-center brightness-50 sm:h-96 lg:h-[430px]"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-slate-950 via-slate-950/65 to-transparent p-6 sm:p-10">
                  <span className="mb-2 inline-block w-fit rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-xs font-bold tracking-wider text-lime-300 uppercase">
                    Entrenamiento · Piso · Equipos
                  </span>
                  <h2 className="max-w-xl text-2xl leading-tight font-black text-white sm:text-4xl lg:text-5xl">
                    Fuerza, constancia y control en cada sesión
                  </h2>
                  <p className="mt-2.5 max-w-2xl text-sm text-slate-300 sm:text-base">
                    Explora las zonas del gimnasio, administra el inventario de
                    máquinas y consulta el catálogo de ejercicios desde
                    computador, tablet o celular.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => abrirMaquinas("todas")}
                      className="cursor-pointer rounded-xl bg-lime-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-lime-300"
                    >
                      Administrar Máquinas
                    </button>
                    <button
                      type="button"
                      onClick={() => setSeccion("ejercicios")}
                      className="cursor-pointer rounded-xl border border-white/20 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                    >
                      Explorar Ejercicios
                    </button>
                  </div>
                </div>
              </section>

              <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border border-white/10 bg-slate-900/90 p-4">
                  <span className="text-xs text-slate-400">Equipos en piso</span>
                  <p className="mt-1 text-2xl font-black text-lime-400 tabular-nums">
                    {totalEquipos}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/90 p-4">
                  <span className="text-xs text-slate-400">Áreas de trabajo</span>
                  <p className="mt-1 text-2xl font-black text-white tabular-nums">
                    {ZONAS.length}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/90 p-4">
                  <span className="text-xs text-slate-400">Horario habitual</span>
                  <p className="mt-1 text-lg font-extrabold text-sky-400 sm:text-xl">
                    05:00 – 22:00
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/90 p-4">
                  <span className="text-xs text-slate-400">Acceso</span>
                  <p className="mt-1 text-lg font-extrabold text-white sm:text-xl">
                    Web · Tablet · Móvil
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs font-bold tracking-widest text-sky-400 uppercase">
                      Secciones del club
                    </p>
                    <h3 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
                      Zonas de entrenamiento
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {ZONAS.map((zona) => (
                    <article
                      key={zona.id}
                      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900"
                    >
                      <img
                        src={zona.foto}
                        alt={zona.nombre}
                        loading="lazy"
                        className="h-60 w-full object-cover brightness-60 transition duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-5">
                        <h4 className="text-lg font-bold text-white">
                          {zona.nombre}
                        </h4>
                        <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                          {zona.subtitulo}
                        </p>
                        <button
                          type="button"
                          onClick={() => abrirMaquinas(zona.filtro)}
                          className="mt-3 w-fit cursor-pointer rounded-xl border border-white/20 bg-slate-900/90 px-3.5 py-2 text-xs font-semibold text-lime-300 transition hover:border-lime-400/50 hover:bg-slate-800"
                        >
                          Ver equipos de {zona.filtro}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <div>
                  <p className="text-xs font-bold tracking-widest text-lime-400 uppercase">
                    Membresías
                  </p>
                  <h3 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
                    Planes de acceso
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {PLANES.map((plan) => (
                    <article
                      key={plan.nombre}
                      className={`rounded-2xl border p-5 ${
                        plan.destacado
                          ? "border-lime-400/50 bg-slate-900"
                          : "border-white/10 bg-slate-900/80"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-base font-bold text-white">
                          {plan.nombre}
                        </h4>
                        {plan.destacado && (
                          <span className="rounded-full bg-lime-400/15 px-2.5 py-0.5 text-[11px] font-bold text-lime-300">
                            Más elegido
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm text-slate-300">
                        {plan.detalle}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            </>
          )}

          {seccion === "zonas" && (
            <section className="space-y-4">
              <div>
                <p className="text-xs font-bold tracking-widest text-sky-400 uppercase">
                  Secciones del club
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                  Zonas de entrenamiento
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {ZONAS.map((zona) => (
                  <article
                    key={zona.id}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900"
                  >
                    <img
                      src={zona.foto}
                      alt={zona.nombre}
                      loading="lazy"
                      className="h-64 w-full object-cover brightness-60 transition duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-5">
                      <h3 className="text-lg font-bold text-white">
                        {zona.nombre}
                      </h3>
                      <p className="mt-1 text-sm text-slate-300">
                        {zona.subtitulo}
                      </p>
                      <button
                        type="button"
                        onClick={() => abrirMaquinas(zona.filtro)}
                        className="mt-3 w-fit cursor-pointer rounded-xl bg-lime-400 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-lime-300"
                      >
                        Filtrar {zona.filtro}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {seccion === "maquinas" && (
            <MaquinasPanel
              categoriaInicial={categoriaInicial}
              onTotalChange={setTotalEquipos}
            />
          )}

          {seccion === "ejercicios" && (
            <section className="rounded-2xl border border-white/10 bg-slate-900/90 p-8 text-center">
              <h2 className="text-xl font-bold text-white">
                Catálogo de Ejercicios
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Aquí integramos tus componentes{" "}
                <code className="text-slate-200">formulario_ejercicio.jsx</code>{" "}
                y <code className="text-slate-200">lista_ejercicios.jsx</code>{" "}
                con el mismo estilo de Tailwind[cite: 5].
              </p>
            </section>
          )}
        </main>
      </div>

      <nav
        className="fixed right-0 bottom-0 left-0 z-40 grid grid-cols-4 gap-1.5 border-t border-white/10 bg-slate-950/95 px-3 py-2.5 backdrop-blur-md md:hidden"
        aria-label="Móvil"
      >
        {[
          { id: "inicio", label: "Inicio" },
          { id: "zonas", label: "Zonas" },
          { id: "maquinas", label: "Máquinas" },
          { id: "ejercicios", label: "Ejercicios" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() =>
              item.id === "maquinas"
                ? abrirMaquinas("todas")
                : setSeccion(item.id)
            }
            className={`cursor-pointer rounded-xl py-2 text-xs font-semibold transition ${
              seccion === item.id
                ? "bg-lime-400 font-bold text-slate-950"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}