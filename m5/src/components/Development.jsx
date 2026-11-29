import waveMiddle from '../assets/img/wave-middle.svg'

const fases = [
  { titulo: 'Prototipo', estado: 'En marcha', actual:true },
  { titulo: 'Demo', estado: 'Siguiente paso' },
  { titulo: 'Beta', estado: 'Más adelante' },
  { titulo: 'Estreno', estado: 'Sin fecha' },
]

export default function Development() {
  return (
    <section id="desarrollo" className=" md:min-h-screen px-15 pb-20 pt-30 md:py-40 md:px-8 bg-wave text-blanco justify-center">
      <h2 className="mb-10 text-3xl font-bold uppercase aparecer-scroll">Development update</h2>

      <ol className="flex flex-col md:flex-row aparecer-scroll">
        {fases.map((fase) => (
          <li key={fase.titulo} className="group flex gap-4 md:flex-1 md:flex-col">
            <div aria-hidden="true" className="flex flex-col items-center md:flex-row">
                <span
                    className={`size-4 shrink-0 rounded-full bg-primario-claro dark:bg-primario-suave ${
                        fase.actual ? 'ring-4 ring-secundario-claro motion-safe:animate-pulse' : ''}`}
                ></span>
              <span className="w-1 flex-1 bg-primario-claro group-last:invisible md:h-1 md:w-auto"></span>
            </div>
            <div className="pb-8 md:pb-0 md:pr-6">
              <h3 className="text-xl font-bold">{fase.titulo}</h3>
              <p className="mt-2">{fase.estado}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}